from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.api.deps import get_current_user
from app.models.user import User
from app.services.seed_service import seed_languages_and_levels, seed_grammar_topics
from app.services.achievement_service import ensure_default_achievements
from app.services.seed_en import seed_english_basics
from app.services.seed_de_extra import seed_german_extra_vocab
from app.services.seed_grammar_de_en import seed_extra_grammar
from app.services.seed_exercises_extra import seed_extra_exercises

router = APIRouter(prefix="/admin", tags=["admin"])


@router.post("/seed")
def run_seed(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if not current_user.is_active:
        raise HTTPException(status_code=403, detail="Not allowed")

    lang_result = seed_languages_and_levels(db)
    grammar_count = seed_grammar_topics(db)
    extra_grammar = seed_extra_grammar(db)
    achievements_created = ensure_default_achievements(db)
    en = seed_english_basics(db)
    de_extra = seed_german_extra_vocab(db)
    extra_ex = seed_extra_exercises(db)

    sample_exercises = 0
    try:
        from app.services.seed_service import seed_sample_exercises
        sample_exercises = seed_sample_exercises(db)
    except Exception:
        pass

    return {
        "message": "Seed completed (focus DE & EN)",
        "languages_created": lang_result["languages"],
        "levels_created": lang_result["levels"],
        "grammar_topics_created": grammar_count,
        "extra_grammar_created": extra_grammar,
        "extra_exercises_created": extra_ex,
        "achievements_created": achievements_created,
        "sample_exercises_created": sample_exercises,
        "english_vocabulary": en.get("vocabulary", 0),
        "english_grammar": en.get("grammar", 0),
        "german_extra_vocabulary": de_extra,
    }
