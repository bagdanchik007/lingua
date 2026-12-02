"""Zusätzliche DE-Vokabeln für den MVP-Fokus."""
from sqlalchemy.orm import Session

from app.models.language import Language
from app.models.vocabulary import Vocabulary

DE_WORDS = [
    ("der Tisch", "the table", "noun"),
    ("der Stuhl", "the chair", "noun"),
    ("das Fenster", "the window", "noun"),
    ("die Tür", "the door", "noun"),
    ("lesen", "to read", "verb"),
    ("schreiben", "to write", "verb"),
    ("sprechen", "to speak", "verb"),
    ("heute", "today", "adverb"),
    ("morgen", "tomorrow", "adverb"),
    ("bitte", "please", "polite"),
]


def seed_german_extra_vocab(db: Session) -> int:
    de = db.query(Language).filter(Language.code == "de").first()
    if not de:
        return 0
    created = 0
    for word, translation, wtype in DE_WORDS:
        exists = (
            db.query(Vocabulary)
            .filter(Vocabulary.language_id == de.id, Vocabulary.word == word)
            .first()
        )
        if exists:
            continue
        db.add(
            Vocabulary(
                language_id=de.id,
                word=word,
                translation=translation,
                word_type=wtype,
                is_active=True,
            )
        )
        created += 1
    if created:
        db.commit()
    return created
