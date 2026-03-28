from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.permissions import AllowAny,IsAuthenticated
from rest_framework.decorators import api_view,permission_classes,authentication_classes
from .models import User, Projects, Task
from rest_framework import status
from .serializers import UserSerializer, ProjectSerializers, TaskSerializers
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate



@api_view(['POST'])
def login_view(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username = username, password = password)

    if user is None:
        return Response({'error':"Invalid credentails"}, status=400)

    refresh = RefreshToken.for_user(user)

    return Response({
        "access": str(refresh.access_token),
        "refresh": str(refresh),
        "role": user.role,
        "user_id": user.id
    })

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_user(request):
    if request.user.role != 'admin':
        return Response({'error':'Only admin can create users'}, status = 403)

    serializer = UserSerializer(data = request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors, status = 401)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_list(request):
    if request.user.role != 'admin':
        return Response({'error': 'Only admin can view users'}, status=403)
    users = User.objects.all()
    serializer = UserSerializer(users, many = True)
    return Response(serializer.data)

@api_view(['POST'])
def register_user(request):
    serializer = UserSerializer(data = request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status = 201)
    return Response(serializer.errors, status = 401)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_project(request):
    serializer = ProjectSerializers(data = request.data)
    if serializer.is_valid():
        serializer.save(created_by = request.user)
        return Response(serializer.data, status = 201)
    return Response(serializer.errors, status = 401)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def project_list(request):
    projects = Projects.objects.all()

    user = request.query_params.get('user')

    if user:
        projects = projects.filter(created_by=user)

    serializer = ProjectSerializers(projects, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_project(request, pk):
    try:
        project = Projects.objects.get(id = pk)
    except Projects.DoesNotExist:
        return Response({'error':'Project not found'}, status = 403)
    
    if project.created_by != request.user:
        return Response({'error': 'Permission denied'}, status=403)
    
    serializer = ProjectSerializers(project, data = request.data, partial = True)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status = 401)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_project(request, pk):
    try:
        project = Projects.objects.get(id = pk)
    except Projects.DoesNotExist:
        return Response({'error':'Project not found'}, status = 403)
    
    if project.created_by != request.user:
        return Response({'error': 'Permission denied'}, status=403)

    project.delete()
    return Response({"message":"Project deleted"})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_task(request):
    serializer = TaskSerializers(data = request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status = 201)
    return Response(serializer.errors, status = 400)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def task_list(request):
    tasks = Task.objects.all()

    project = request.query_params.get('project')
    status = request.query_params.get('status')
    user = request.query_params.get('user')

    if project:
        tasks = tasks.filter(project_id=project)

    if status:
        tasks = tasks.filter(status=status)

    if user:
        tasks = tasks.filter(assigned_to=user)

    serializer = TaskSerializers(tasks, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_task(request, pk):
    try:
        task = Task.objects.get(id=pk)
    except Task.DoesNotExist:
        return Response({'error': 'Task not found'}, status=404)

    serializer = TaskSerializers(task, data=request.data, partial=True)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors, status=400)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_task(request, pk):
    try:
        task = Task.objects.get(id=pk)
    except Task.DoesNotExist:
        return Response({'error': 'Task not found'}, status=404)

    task.delete()
    return Response({'message': 'Task deleted'})