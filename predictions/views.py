from rest_framework import viewsets
from .models import DiseasePrediction
from .serializers import DiseasePredictionSerializer

class DiseasePredictionViewSet(viewsets.ModelViewSet):
    queryset = DiseasePrediction.objects.all()
    serializer_class = DiseasePredictionSerializer