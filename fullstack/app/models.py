from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    Role_Choices = (
        ('admin', 'Admin'),
        ('developer', 'Developer')
    )
    role = models.CharField(max_length=15, choices= Role_Choices )

class Projects(models.Model):
    name = models.CharField(max_length=250)
    description = models.TextField()
    created_by = models.ForeignKey('User', on_delete=models.CASCADE)

class Task(models.Model):
    Status_Choice = (
        ('todo', 'To DO'),
        ('in_progress', 'In Progress'),
        ('done', 'Done')
    )
    title = models.CharField(max_length=100)
    description = models.TextField()
    status = models.CharField(max_length=50,  choices=Status_Choice)
    project = models.ForeignKey(Projects, on_delete=models.CASCADE)
    assigned_to = models.ForeignKey(User, on_delete=models.CASCADE)
    due_date = models.DateField()

    