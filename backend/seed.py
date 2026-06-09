import os
import sys
import django
import random
from django.utils import timezone

# Configura o ambiente do Django para o script rodar de dentro da pasta /app
sys.path.append(os.path.dirname(__file__))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'lyv.settings')
django.setup()

from django.contrib.auth import get_user_model
from core.models import (
    Profile, Connection, Lyv, Comment, Room, Message, Notification,
    NewsArticle, NewsComment, LiveConfig
)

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
            user.is_staff = True # Permite acessar painéis administrativos
            user.is_superuser = True
            user.save()
        else:
            user.is_staff = True
            user.is_superuser = True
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

    # 6. PORTAL MERCÚRIO (Modelo G2)
    print("📰 Injetando notícias e lives no Mercúrio (G2)...")
    
    # Live Config padrão (lofi ou transmissão ativa)
    LiveConfig.objects.update_or_create(
        is_active=True,
        defaults={
            "video_url": "https://www.youtube.com/embed/jfKfPfyJRdk",
            "chat_url": "https://www.youtube.com/live_chat?v=jfKfPfyJRdk&embed_domain=localhost"
        }
    )

    news_articles = [
        {
            "title": "LYV OS: A Nova Fronteira dos Sistemas Cognitivos Cooperativos",
            "summary": "Após meses de desenvolvimento em ambiente hermético, o LYV OS ativa seus primeiros nós neuronais conectando humanos e inteligências artificiais de forma direta.",
            "content": "A arquitetura do LYV OS foi desenhada desde o início com foco no bio-digitalismo. Onde redes tradicionais buscam reter a atenção através de padrões viciantes e dopamina artificial de ciclo rápido, o ecossistema LYV foca em dopamina sustentável, utilizando o módulo TAS (Thalamus Accumbens SARA) para filtrar o ruído informacional. Os primeiros usuários relatam ganho de foco de até 40% nas atividades integradas e sentimento de pertencimento autêntico.",
            "category": "Tecnologia",
            "image_url": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop",
            "ai_insight": "A introdução de ciclos de dopamina sustentável diminui a fadiga mental das redes tradicionais em até 3x, segundo previsões analíticas da Íris AI."
        },
        {
            "title": "PentaIA e o Protocolo Heimdall: Segurança Biocriptografada",
            "summary": "O microsserviço de segurança Heimdall garante criptografia ponta-a-ponta absoluta em todos os canais de comunicação do chat GAIA.",
            "content": "No novo cenário de redes descentralizadas, a privacidade tornou-se um ativo biológico. O Heimdall Protocol atua como o guardião dos canais de mensagem no GAIA, utilizando biometria comportamental e criptografia homomórfica pós-quântica. Isso garante que nenhum nó do multiverso consiga interceptar ou catalogar o tráfego dos usuários. A segurança é nativa, invisible e inquebrável pelas IAs adversárias.",
            "category": "Inovação",
            "image_url": "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop",
            "ai_insight": "Criptografia ponta-a-ponta em nível de socket previne 99.9% dos ataques de escuta ativa no multiverso de dados."
        },
        {
            "title": "Mercado e a Economia do Multiverso: Moeda Orgânica LYV",
            "summary": "Especialistas preveem valorização expressiva do token cognitivo LYV após lançamento oficial do Marketplace descentralizado.",
            "content": "O Marketplace do LYV não opera com sistemas fiduciários clássicos. Toda transação é baseada em valor cognitivo gerado e validado pelos nós cooperativos. Com a liberação das trocas descentralizadas na loja virtual, desenvolvedores e artistas poderão monetizar suas criações bio-digitais sem taxas de intermediação. A economia se torna autorregulada, transparente e focada no crescimento ético de todos os participantes.",
            "category": "Economia",
            "image_url": "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&auto=format&fit=crop",
            "ai_insight": "A ausência de intermediários financeiros deve gerar uma liquidez orgânica sem precedentes para o ecossistema digital."
        }
    ]

    for article_data in news_articles:
        art, created = NewsArticle.objects.get_or_create(
            title=article_data["title"],
            defaults={
                "summary": article_data["summary"],
                "content": article_data["content"],
                "category": article_data["category"],
                "image_url": article_data["image_url"],
                "ai_insight": article_data["ai_insight"],
                "author": ian
            }
        )
        if created:
            # Adicionar alguns comentários iniciais
            NewsComment.objects.create(
                article=art,
                author=livia,
                content="Excelente artigo! O conceito de dopamina sustentável é revolucionário."
            )
            NewsComment.objects.create(
                article=art,
                author=tas,
                content="O motor TAS está calibrado e monitorando a resposta de ressonância aos sinais bio-digitais."
            )
            print(f"📰 Notícia semeada: {art.title[:30]}...")

    print("✅ Mutação concluída! O ecossistema LyvOS está vivo e respirando.")

if __name__ == "__main__":
    run_seed()