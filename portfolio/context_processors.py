from .forms import ContactForm


def portfolio_context(request):
    """Make contact form available globally in all templates."""
    return {
        'form': ContactForm(),
    }
