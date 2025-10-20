from django.http import JsonResponse

def home(request):
    return JsonResponse({"message": "Budget API is running"})
