from django.urls import path
from . import views

urlpatterns = [
    path('login/', views.login_view),
    path('create_user/', views.create_user),
    path('register/', views.register_user),
    path('users/', views.user_list),
    path('add_project/', views.add_project),
    path('projects/', views.project_list),
    path('projects/<int:pk>/', views.update_project),
    path('projects/delete/<int:pk>/', views.delete_project),
    path('tasks/', views.task_list),
    path('tasks/create/', views.create_task),
    path('tasks/<int:pk>/', views.update_task),
    path('tasks/delete/<int:pk>/', views.delete_task),
]