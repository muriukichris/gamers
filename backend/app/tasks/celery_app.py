from celery import Celery

celery_app = Celery("gamer_tasks")
celery_app.conf.task_serializer = "json"
celery_app.conf.result_serializer = "json"
celery_app.conf.accept_content = ["json"]
celery_app.conf.task_acks_late = True
celery_app.conf.worker_prefetch_multiplier = 1
