from django.apps import AppConfig


class TransportAppConfig(AppConfig):
    name = 'transport_app'

    def ready(self):
        import transport_app.signals