from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

import os
import uuid
import logging
import bcrypt
import jwt
from datetime import datetime, timezone, timedelta
from typing import List, Optional, Any, Dict

from fastapi import FastAPI, APIRouter, HTTPException, Request, Depends
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr


# ------------------------------------------------------------------ DB --------
mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]


# ------------------------------------------------------------------ APP -------
app = FastAPI(title="Viviane Almeida Studio API")
api_router = APIRouter(prefix="/api")


# ----------------------------------------------------------- AUTH HELPERS -----
JWT_ALGORITHM = "HS256"
ACCESS_TOKEN_DAYS = 7


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))


def get_jwt_secret() -> str:
    return os.environ["JWT_SECRET"]


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(days=ACCESS_TOKEN_DAYS),
        "type": "access",
    }
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)


async def get_current_admin(request: Request) -> dict:
    auth = request.headers.get("Authorization", "")
    if not auth.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Não autenticado")
    token = auth[7:]
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Tipo de token inválido")
        user = await db.admin_users.find_one(
            {"id": payload["sub"]}, {"_id": 0, "password_hash": 0}
        )
        if not user:
            raise HTTPException(status_code=401, detail="Usuário não encontrado")
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expirado")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Token inválido")


# -------------------------------------------------------------- MODELS --------
class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class LoginResponse(BaseModel):
    token: str
    user: Dict[str, Any]


class ServiceItem(BaseModel):
    id: str
    name: str
    subtitle: Optional[str] = ""
    description: Optional[str] = ""
    priceFrom: Optional[str] = ""
    note: Optional[str] = ""


class ServiceGroup(BaseModel):
    id: str
    title: str
    overline: Optional[str] = ""
    intro: Optional[str] = ""
    services: List[ServiceItem] = Field(default_factory=list)


class HairLength(BaseModel):
    name: str
    detail: Optional[str] = ""


class SiteInfo(BaseModel):
    name: str = "Viviane Almeida"
    tagline: str = "Studio de Beleza"
    phoneDisplay: str = "11 97550-1809"
    phoneDigits: str = "5511975501809"
    instagramHandle: str = "@almeiida_sal"
    instagramUrl: str = "https://www.instagram.com/almeiida_sal"
    email: str = "nina.bahiaoff@gmail.com"
    addressStreet: str = "Rua Edson Evaristo Ferreira, 89"
    aboutTitle: str = "Cada fio, uma história. Cada atendimento, a sua melhor versão."
    aboutBody: str = (
        "Sou a Viviane Almeida, profissional especializada em alisamentos e tratamentos "
        "capilares. Trabalho com protocolos personalizados, priorizando saúde, estrutura "
        "e resultado duradouro. Também ofereço outros serviços voltados à transformação "
        "e valorização dos fios, sempre com técnica e excelência."
    )


class SiteContent(BaseModel):
    site: SiteInfo
    serviceGroups: List[ServiceGroup]
    hairLengths: List[HairLength]


# ---------------------------------------------------------- DEFAULT SEED ------
DEFAULT_CONTENT: Dict[str, Any] = {
    "site": SiteInfo().model_dump(),
    "hairLengths": [
        {"name": "Extra Curto", "detail": "Acima dos ombros"},
        {"name": "Curto", "detail": "Na altura dos ombros"},
        {"name": "Médio", "detail": "Até o busto"},
        {"name": "Longo", "detail": "Abaixo do busto"},
        {"name": "Extra Longo", "detail": "Até a cintura"},
        {"name": "Rapunzel", "detail": "Abaixo da cintura"},
    ],
    "serviceGroups": [
        {
            "id": "alisamentos",
            "title": "Alisamentos & Realinhamentos",
            "overline": "Linha principal",
            "intro": "Alisamento capilar com técnica e protocolo personalizado, mantendo movimento, brilho e a saúde dos fios.",
            "services": [
                {"id": "progressiva-organica", "name": "Progressiva Orgânica", "subtitle": "Sem formol", "description": "Tratamento de alinhamento capilar que reduz volume, controla o frizz e proporciona fios mais disciplinados e com brilho intenso. Mantém movimento e naturalidade.", "priceFrom": "A partir de R$ 120", "note": "Valor pode variar conforme o tamanho do cabelo."},
                {"id": "progressiva-formol", "name": "Progressiva c/ Formol", "subtitle": "Alinhamento intenso", "description": "Procedimento aplicado apenas na área de crescimento natural, mantendo o comprimento já alinhado e preservando o resultado anterior.", "priceFrom": "A partir de R$ 150", "note": "Valor pode variar conforme o tamanho do cabelo."},
                {"id": "retoque-raiz", "name": "Retoque da Raiz", "subtitle": "Manutenção até 3 meses", "description": "Manutenção estratégica para preservar o alisamento já realizado, com consistência e respeito à saúde dos fios.", "priceFrom": "R$ 150 — 180", "note": "Janela de até 3 meses para o retoque."},
            ],
        },
        {
            "id": "terapias",
            "title": "Terapias Capilares",
            "overline": "Reconstrução & cauterização",
            "intro": "Procedimentos voltados à recuperação, nutrição e fortalecimento da fibra capilar, promovendo saúde, brilho e equilíbrio aos fios.",
            "services": [
                {"id": "reconstrucao-essencial", "name": "Reconstrução Essencial", "subtitle": "Reposição proteica", "description": "Tratamento de reposição proteica indicado para fios fragilizados ou quimicamente danificados, promovendo fortalecimento e maior resistência da fibra capilar.", "priceFrom": "R$ 100", "note": ""},
                {"id": "reconstrucao-premium", "name": "Reconstrução Premium", "subtitle": "Protocolo intensivo", "description": "Versão completa da reconstrução, com camadas de nutrição e selagem para resultados mais duradouros em fios muito comprometidos.", "priceFrom": "R$ 160", "note": ""},
                {"id": "cauterizacao-essencial", "name": "Cauterização Essencial", "subtitle": "Selagem térmica", "description": "Procedimento de selagem térmica que auxilia na reposição de massa capilar, redução da porosidade e alinhamento dos fios.", "priceFrom": "R$ 130", "note": ""},
                {"id": "cauterizacao-premium", "name": "Cauterização Premium", "subtitle": "Selagem reforçada", "description": "Cauterização completa com camadas extras de nutrição, ideal para devolver maciez, brilho e o alinhamento natural da fibra.", "priceFrom": "R$ 180", "note": ""},
            ],
        },
        {
            "id": "tratamentos",
            "title": "Tratamentos & Hidratação",
            "overline": "Saúde dos fios",
            "intro": "Hidratação, nutrição, detox e cronograma capilar — protocolos que devolvem maciez, brilho e equilíbrio à fibra capilar.",
            "services": [
                {"id": "hidratacao", "name": "Hidratação", "subtitle": "Reposição hídrica", "description": "Tratamento de reposição hídrica que devolve maciez, leveza e brilho aos fios ressecados, restaurando o aspecto saudável e sedoso.", "priceFrom": "R$ 60", "note": ""},
                {"id": "nutricao-essencial", "name": "Nutrição Essencial", "subtitle": "Reposição de lipídios", "description": "Procedimento focado na reposição de lipídios essenciais — auxilia na redução do frizz, controle do ressecamento e na maleabilidade dos fios.", "priceFrom": "R$ 60", "note": ""},
                {"id": "detox-essencial", "name": "Detox Capilar Essencial", "subtitle": "Limpeza profunda", "description": "Limpeza profunda do couro cabeludo e dos fios, removendo resíduos acumulados, excesso de oleosidade e preparando o cabelo para outros procedimentos.", "priceFrom": "R$ 80", "note": ""},
                {"id": "detox-premium", "name": "Detox Capilar Premium", "subtitle": "Detox completo", "description": "Versão completa do detox, com etapas extras de equilíbrio do couro cabeludo e finalização para potencializar os tratamentos seguintes.", "priceFrom": "R$ 120", "note": ""},
                {"id": "cronograma-3", "name": "Cronograma Capilar — 3 sessões", "subtitle": "Plano completo", "description": "Protocolo personalizado que intercala hidratação, nutrição e reconstrução, promovendo recuperação gradual e manutenção contínua da saúde dos fios.", "priceFrom": "R$ 180", "note": ""},
                {"id": "cronograma-4", "name": "Cronograma Capilar — 4 sessões", "subtitle": "Plano estendido", "description": "Versão estendida do cronograma capilar, ideal para fios muito comprometidos que precisam de uma jornada mais longa de recuperação.", "priceFrom": "R$ 240", "note": ""},
            ],
        },
        {
            "id": "coloracao",
            "title": "Serviços de Coloração",
            "overline": "Cor & luminosidade",
            "intro": "Tonalização e banho de brilho para realçar a sua cor com sofisticação, profundidade e brilho natural.",
            "services": [
                {"id": "tonalizacao-cliente", "name": "Tonalização — Tinta da Cliente", "subtitle": "Você traz, eu aplico", "description": "Técnica de clareamento suave que realça cabelos castanhos com pontos de luz estratégicos. Brilho, profundidade e naturalidade, mantendo a base escura para um efeito moderno e sofisticado.", "priceFrom": "R$ 90", "note": ""},
                {"id": "tonalizacao-salao", "name": "Tonalização — Tinta do Salão", "subtitle": "Produto incluso", "description": "Mesma técnica de tonalização, com tinta profissional do salão já incluída no valor — sem se preocupar em comprar nada.", "priceFrom": "R$ 110", "note": ""},
                {"id": "banho-brilho-cliente", "name": "Banho de Brilho — Tinta da Cliente", "subtitle": "Reviva sua cor", "description": "Tratamento que intensifica a cor, devolve luminosidade e deixa os fios mais saudáveis e sedosos. Ideal para revitalizar fios opacos e manter a cor sempre vibrante.", "priceFrom": "R$ 100", "note": ""},
                {"id": "banho-brilho-salao", "name": "Banho de Brilho — Tinta do Salão", "subtitle": "Produto incluso", "description": "Banho de brilho completo com tinta profissional do salão inclusa, para um resultado uniforme e duradouro.", "priceFrom": "R$ 130", "note": ""},
            ],
        },
        {
            "id": "outros",
            "title": "Outros Serviços",
            "overline": "Beleza no dia a dia",
            "intro": "Cortes, escova, babyliss e penteados — finalizações que valorizam o seu visual em qualquer ocasião.",
            "services": [
                {"id": "cortes", "name": "Cortes", "subtitle": "Forma & movimento", "description": "Cortes pensados para valorizar o formato do rosto e o movimento natural dos fios — femininos, masculinos e infantis.", "priceFrom": "A partir de R$ 60", "note": "Valor pode variar conforme o tamanho e o volume do cabelo."},
                {"id": "escova-babyliss", "name": "Escova ou Babyliss", "subtitle": "Finalização perfeita", "description": "Escova lisa, modelada ou ondas com babyliss — para o dia a dia, eventos ou aquele clique que pede um cabelo impecável.", "priceFrom": "A partir de R$ 70", "note": "Valor pode variar conforme o tamanho e o volume do cabelo."},
                {"id": "penteados", "name": "Penteados", "subtitle": "Festas & ocasiões especiais", "description": "Penteados sob medida para casamentos, debutantes, formaturas e eventos. Estilos clássicos, românticos ou modernos — combinados ao seu look.", "priceFrom": "Sob consulta", "note": ""},
            ],
        },
        {
            "id": "protocolos",
            "title": "Protocolos Especiais",
            "overline": "Combos exclusivos",
            "intro": "Para quem busca uma transformação completa com o melhor custo-benefício. Combinações pensadas pra entregar resultado no mesmo atendimento.",
            "services": [
                {"id": "combo-hidratacao-escova", "name": "Hidratação + Escova", "subtitle": "Brilho instantâneo", "description": "Combo perfeito para devolver hidratação aos fios e finalizar com escova impecável. Ideal para o dia a dia ou ocasiões especiais.", "priceFrom": "R$ 75", "note": ""},
                {"id": "combo-progressiva-hidratacao", "name": "Progressiva + Hidratação", "subtitle": "Transformação completa", "description": "Alisamento progressivo combinado a uma hidratação profunda — fios alinhados, nutridos e com brilho marcante em uma só sessão.", "priceFrom": "R$ 175", "note": ""},
            ],
        },
    ],
}


# --------------------------------------------------------------- ROUTES -------
@api_router.get("/")
async def root():
    return {"status": "ok", "studio": "Viviane Almeida"}


# Auth
@api_router.post("/auth/login", response_model=LoginResponse)
async def login(payload: LoginRequest):
    email = payload.email.lower().strip()
    user = await db.admin_users.find_one({"email": email}, {"_id": 0})
    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="E-mail ou senha incorretos")
    token = create_access_token(user["id"], user["email"])
    safe_user = {k: v for k, v in user.items() if k != "password_hash"}
    return LoginResponse(token=token, user=safe_user)


@api_router.get("/auth/me")
async def me(current=Depends(get_current_admin)):
    return current


# Public content
@api_router.get("/content", response_model=SiteContent)
async def get_content():
    doc = await db.site_content.find_one({"key": "main"}, {"_id": 0, "key": 0})
    if not doc:
        return SiteContent(**DEFAULT_CONTENT)
    return SiteContent(**doc)


# Admin content
@api_router.put("/content", response_model=SiteContent)
async def update_content(content: SiteContent, current=Depends(get_current_admin)):
    payload = content.model_dump()
    payload["updated_at"] = datetime.now(timezone.utc).isoformat()
    payload["updated_by"] = current.get("email")
    await db.site_content.update_one(
        {"key": "main"},
        {"$set": payload, "$setOnInsert": {"key": "main"}},
        upsert=True,
    )
    fresh = await db.site_content.find_one(
        {"key": "main"}, {"_id": 0, "key": 0, "updated_at": 0, "updated_by": 0}
    )
    return SiteContent(**fresh)


app.include_router(api_router)


# ----------------------------------------------------------------- CORS ------
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------------------- LOGGER ------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger("viviane-studio")


# ---------------------------------------------------------------- SEED -------
async def seed_admin():
    admin_email = os.environ.get("ADMIN_EMAIL", "").lower().strip()
    admin_password = os.environ.get("ADMIN_PASSWORD", "")
    if not admin_email or not admin_password:
        logger.warning("ADMIN_EMAIL/ADMIN_PASSWORD não definidos — pulando seed")
        return
    existing = await db.admin_users.find_one({"email": admin_email})
    if existing is None:
        await db.admin_users.insert_one(
            {
                "id": str(uuid.uuid4()),
                "email": admin_email,
                "password_hash": hash_password(admin_password),
                "name": "Viviane",
                "role": "admin",
                "created_at": datetime.now(timezone.utc).isoformat(),
            }
        )
        logger.info("Admin seeded: %s", admin_email)
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.admin_users.update_one(
            {"email": admin_email},
            {"$set": {"password_hash": hash_password(admin_password)}},
        )
        logger.info("Admin password updated: %s", admin_email)


async def seed_content():
    existing = await db.site_content.find_one({"key": "main"})
    if existing is None:
        doc = {**DEFAULT_CONTENT, "key": "main"}
        await db.site_content.insert_one(doc)
        logger.info("Default site content seeded")


@app.on_event("startup")
async def on_startup():
    await db.admin_users.create_index("email", unique=True)
    await db.site_content.create_index("key", unique=True)
    await seed_admin()
    await seed_content()


@app.on_event("shutdown")
async def on_shutdown():
    client.close()
