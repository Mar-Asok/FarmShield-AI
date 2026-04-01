from django.db import models
from farmers.models import Farmer

class SensorReading(models.Model):
    farmer = models.ForeignKey(Farmer, on_delete=models.CASCADE)
    soil_moisture = models.FloatField()
    soil_temperature = models.FloatField()
    soil_ph = models.FloatField()
    air_temperature = models.FloatField()
    humidity = models.FloatField()
    leaf_wetness = models.FloatField()
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.farmer.name} - {self.timestamp}"