from django.shortcuts import render, redirect
from django.contrib import messages
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from .models import ContactMessage, Skill, Project
from .forms import ContactForm
import json


def home(request):
    """Main portfolio page with all sections."""
    skills = Skill.objects.all()
    projects = Project.objects.all()

    context = {
        'skills': skills,
        'projects': projects,
        'page_title': 'Jasmin Pableo | Portfolio',
    }
    return render(request, 'portfolio/index.html', context)


@require_POST
def contact_submit(request):
    """Handle contact form submission via AJAX."""
    form = ContactForm(request.POST)
    if form.is_valid():
        contact = form.save()
        return JsonResponse({
            'success': True,
            'message': 'Thank you! Your message has been sent successfully. I\'ll get back to you soon! 💌'
        })
    else:
        errors = {field: errors[0] for field, errors in form.errors.items()}
        return JsonResponse({
            'success': False,
            'message': 'Please fix the errors below.',
            'errors': errors
        }, status=400)


def about(request):
    """About page."""
    return render(request, 'portfolio/index.html', {'section': 'about'})
