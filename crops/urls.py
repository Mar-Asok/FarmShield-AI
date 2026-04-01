from rest_framework.routers import DefaultRouter
from .views import CropViewSet

router = DefaultRouter()
router.register(r'crops', CropViewSet)

urlpatterns = router.urls