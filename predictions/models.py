from django.db import models
from farmers.models import Farmer
from sensors.models import SensorReading

class DiseasePrediction(models.Model):
    RISK_LEVELS = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    ]
    farmer = models.ForeignKey(Farmer, on_delete=models.CASCADE)
    sensor = models.ForeignKey(SensorReading, on_delete=models.CASCADE)
    disease = models.CharField(max_length=100)
    risk_level = models.CharField(max_length=10, choices=RISK_LEVELS)
    recommendation = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.farmer.name} - {self.disease} - {self.risk_level}"