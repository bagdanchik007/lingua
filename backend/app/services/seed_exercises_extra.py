"""Zusätzliche Beispiel-Übungen DE/EN."""
from sqlalchemy.orm import Session

from app.models.language import Language
from app.models.exercise import Exercise

SAMPLES = [
    {
        "code": "de",
        "type": "multiple_choice",
        "prompt": "Welcher Artikel passt? ___ Hund bellt.",
        "answer": "Der",
        "options": ["Der", "Die", "Das"],
        "explanation": "Hund ist maskulin → der.",
    },
    {
        "code": "de",
        "type": "fill_blank",
        "prompt": "Ich _____ Deutsch. (lernen, Präsens, ich)",
        "answer": "lerne",
        "options": None,
        "explanation": "ich lerne",
    },
    {
        "code": "en",
        "type": "multiple_choice",
        "prompt": "Choose the correct form: She ___ to school.",
        "answer": "goes",
        "options": ["go", "goes", "going"],
        "explanation": "3rd person singular → goes.",
    },
    {
        "code": "en",
        "type": "fill_blank",
        "prompt": "This is ___ apple. (a/an)",
        "answer": "an",
        "options": None,
        "explanation": "an before vowel sound",
    },
]


def seed_extra_exercises(db: Session) -> int:
    created = 0
    for s in SAMPLES:
        lang = db.query(Language).filter(Language.code == s["code"]).first()
        if not lang:
            continue
        exists = (
            db.query(Exercise)
            .filter(Exercise.prompt == s["prompt"], Exercise.language_id == lang.id)
            .first()
        )
        if exists:
            continue
        db.add(
            Exercise(
                language_id=lang.id,
                exercise_type=s["type"],
                prompt=s["prompt"],
                correct_answer=s["answer"],
                alternatives={"options": s["options"]} if s["options"] else None,
                explanation=s["explanation"],
                difficulty=1,
                is_active=True,
            )
        )
        created += 1
    if created:
        db.commit()
    return created
