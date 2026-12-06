"""Zusätzliche Grammatik-Themen DE/EN für MVP-Content."""
from sqlalchemy.orm import Session

from app.models.language import Language
from app.models.level import Level
from app.models.grammar import GrammarTopic

TOPICS = [
    {
        "code": "de",
        "slug": "bestimmte-artikel",
        "title": "Bestimmte Artikel (der/die/das)",
        "explanation": "Maskulin: der, Feminin: die, Neutral: das. Im Plural immer die.",
        "examples": "der Mann, die Frau, das Kind, die Kinder",
        "order": 1,
    },
    {
        "code": "de",
        "slug": "praesens-regelmaessig",
        "title": "Präsens regelmäßiger Verben",
        "explanation": "Stamm + Endungen: -e, -st, -t, -en, -t, -en.",
        "examples": "ich lerne, du lernst, er lernt, wir lernen",
        "order": 2,
    },
    {
        "code": "en",
        "slug": "simple-present",
        "title": "Simple Present",
        "explanation": "Base form; 3rd person singular adds -s/-es. Questions with do/does.",
        "examples": "I work. She works. Do you work?",
        "order": 1,
    },
    {
        "code": "en",
        "slug": "articles-a-an-the",
        "title": "Articles a / an / the",
        "explanation": "a before consonant sounds, an before vowel sounds, the for specific nouns.",
        "examples": "a book, an apple, the sun",
        "order": 2,
    },
]


def seed_extra_grammar(db: Session) -> int:
    created = 0
    for item in TOPICS:
        lang = db.query(Language).filter(Language.code == item["code"]).first()
        if not lang:
            continue
        exists = db.query(GrammarTopic).filter(GrammarTopic.slug == item["slug"]).first()
        if exists:
            continue
        level = (
            db.query(Level)
            .filter(Level.language_id == lang.id)
            .order_by(Level.id)
            .first()
        )
        db.add(
            GrammarTopic(
                language_id=lang.id,
                level_id=level.id if level else None,
                title=item["title"],
                slug=item["slug"],
                explanation=item["explanation"],
                examples=item["examples"],
                order=item["order"],
                is_active=True,
            )
        )
        created += 1
    if created:
        db.commit()
    return created
