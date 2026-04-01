from rest_framework.routers import DefaultRouter
from .views import DiseasePredictionViewSet

router = DefaultRouter()
router.register(r'predictions', DiseasePredictionViewSet)

urlpatterns = router.urls