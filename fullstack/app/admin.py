from django.contrib import admin
from .models import User, Projects, Task

admin.site.register(User)
admin.site.register(Projects)
admin.site.register(Task)
