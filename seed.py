import os
import sys
import django
import random
from django.utils import timezone

# Configura o ambiente do Django para o script rodar por fora
sys.path.append(os.path.join(os.path.dirname(__file__), 'backend'))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'lyv.settings')
django.setup()

from django.contrib.auth import get_user_model
from core.models import Profile, Connection, Lyv, Comment, Room, Message, Notification

User = get_user_model()

def run_seed():
    print("🧬 Iniciando a injeção de vida no ecossistema Lyv...")

    # 1. CRIANDO USUÁRIOS (Células)
    users_data = [
        {"username": "iansantos", "name": "Ian Santos", "email": "ian@lyv.com", "bio": "Arquiteto da Pentaia. Bio-digitalismo na veia."},
        {"username": "livia", "name": "Lívia", "email": "livia@lyv.com", "bio": "Explorando o Multiverso e capturando momentos. 📸"},
        {"username": "zios_admin", "name": "ZIOS System", "email": "zios@lyv.com", "bio": "Entidade de Comando. Monitorando a rede."},
        {"username": "tas_bot", "name": "TAS Engine", "email": "tas@lyv.com", "bio": "Filtrando o ruído, recompensando a mente."},
        {"username": "heimdall", "name": "Heimdall Protocol", "email": "heimdall@lyv.com", "bio": "A criptografia é absoluta. Nada passa."}
    ]

    created_users = []
    for data in users_data:
        user, created = User.objects.get_or_create(
            username=data["username"],
            defaults={
                "email": data["email"],
                "first_name": data["name"].split()[0],
                "last_name": data["name"].split()[-1] if len(data["name"].split()) > 1 else ""
            }
        )
        if created:
            user.set_password("lyv2026!") # Senha padrão para todos
            user.save()
        
        # Atualiza o perfil
        profile, _ = Profile.objects.get_or_create(user=user)
        profile.full_name = data["name"]
        profile.bio = data["bio"]
        profile.is_verified = True if "System" in data["name"] or "Engine" in data["name"] else False
        profile.save()
        
        created_users.append(user)
        print(f"👤 Célula ativada: {user.username}")

    ian, livia, zios, tas, heimdall = created_users

    # 2. CRIANDO CONEXÕES (Sinapses / Seguidores)
    print("🔗 Estabelecendo sinapses nervosas (Seguidores)...")
    connections = [
        (livia, ian), (zios, ian), (tas, ian), (heimdall, ian), # Todos seguem o Ian
        (ian, livia), # Ian segue a Livia
        (ian, zios), (ian, tas) # Ian segue as IAs
    ]
    
    for follower, target in connections:
        Connection.objects.get_or_create(follower=follower, target=target, defaults={"status": "active"})

    # 3. CRIANDO POSTS (Pulsos no Lyv)
    print("🌐 Injetando pulsos de informação no Lyv...")
    pulsos_data = [
        (ian, "O bio-digitalismo não é sobre imitar a natureza na tela, é sobre fazer o código respirar. Bem-vindos ao Lyvifi. 🧬"),
        (livia, "Acabei de testar a nova câmera. O processamento neural nas imagens está absurdo! 📸✨"),
        (zios, "Diretriz 01: O sistema de recompensas deve focar em dopamina sustentável. TAS está calibrado e operante."),
        (tas, "Detectando anomalias positivas na rede. O engajamento orgânico subiu 40% após a ativação do novo algoritmo SARA."),
        (heimdall, "Ponte Bifröst ativada. Criptografia ponta-a-ponta em 100% das instâncias do GAIA. Estão todos seguros.")
    ]

    created_lyvs = []
    for author, content in pulsos_data:
        lyv, _ = Lyv.objects.get_or_create(author=author, content=content, defaults={"visibility": "public"})
        created_lyvs.append(lyv)

    # 4. INTERAÇÕES (Curtidas e Comentários)
    print("❤️ Gerando engajamento ético...")
    for lyv in created_lyvs:
        if lyv.author in [ian, livia]:
            lyv.likes.add(zios, tas)
        lyv.likes.add(ian, livia)
        
    Comment.objects.get_or_create(
        lyv=created_lyvs[0],
        author=livia, 
        defaults={"content": "Ficou incrível! A arquitetura está perfeita."}
    )


    # 5. GAIA (Mensagens Diretas)
    print("💬 Abrindo canal de comunicação seguro no GAIA...")
    # Cria uma sala de DM entre Ian e Livia
    dm_room = Room.objects.filter(type='dm', participants=ian).filter(participants=livia).first()
    if not dm_room:
        dm_room = Room.objects.create(type='dm')
        dm_room.participants.add(ian, livia)

    mensagens = [
        (ian, "Conseguimos. O Lyvifi está no ar, rodando direto do Supabase no Docker."),
        (livia, "Estou vendo aqui, a fluidez está surreal. Muito orgulho do que construímos!"),
        (ian, "O próximo passo é ligarmos a Íris definitivamente no Mercúrio para as trends em tempo real.")
    ]

    for sender, text in mensagens:
        Message.objects.get_or_create(room=dm_room, sender=sender, content=text)

    print("✅ Mutação concluída! O ecossistema LyvOS está vivo e respirando.")

if __name__ == "__main__":
    run_seed()