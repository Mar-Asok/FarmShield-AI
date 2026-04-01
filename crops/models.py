from django.db import models
from farmers.models import Farmer

class Crop(models.Model):
    farmer = models.ForeignKey(Farmer, on_delete=models.CASCADE)
    crop_name = models.CharField(max_length=100)
    area_hectares = models.FloatField()
    planting_date = models.DateField()
    expected_harvest = models.DateField()

    def __str__(self):
        return f"{self.farmer.name} - {self.crop_name}"