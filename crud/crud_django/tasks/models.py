from django.db import models

# Create your models here.

class Task(models.Model):
    titre = models.CharField(max_length=200)
    description = models.TextField()
    statut = models.CharField(max_length=50, choices=[("à faire","à faire"),("en cours","en cours"),("terminée","terminée")])
    date_creation = models.DateTimeField(auto_now_add=True)
