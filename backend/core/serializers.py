from rest_framework import serializers
from django.contrib.auth.models import User

class UserSerializer(serializers.ModelSerializer):
    initials = serializers.SerializerMethodField()
    avatar = serializers.SerializerMethodField()
    
    # Campos que vêm do relacionamento com Profile
    bio = serializers.CharField(source='profile.bio', read_only=True)
    is_premium = serializers.BooleanField(source='profile.is_premium', read_only=True)
    
    class Meta:
        model = User
        fields = [
            'id', 
            'username', 
            'first_name', 
            'last_name', 
            'email', 
            'initials', 
            'avatar', 
            'bio', 
            'date_joined',
            'is_premium',
            'is_staff'
        ]
    
    def get_initials(self, obj):
        if obj.first_name and obj.last_name:
            return f"{obj.first_name[0]}{obj.last_name[0]}".upper()
        return obj.username[:2].upper()
    
    def get_avatar(self, obj):
        # Verifica se o perfil existe e se tem avatar
        if hasattr(obj, 'profile') and obj.profile.avatar:
            try:
                return obj.profile.avatar.url
            except ValueError:
                return None
        return None


# --- PORTAL MERCÚRIO (SERIALIZERS) ---
from .models import NewsArticle, NewsComment, LiveConfig

class NewsCommentSerializer(serializers.ModelSerializer):
    author_details = UserSerializer(source='author', read_only=True)

    class Meta:
        model = NewsComment
        fields = ['id', 'article', 'author', 'author_details', 'content', 'created_at']
        read_only_fields = ['author']


class NewsArticleSerializer(serializers.ModelSerializer):
    author_details = UserSerializer(source='author', read_only=True)
    comments_count = serializers.SerializerMethodField()

    class Meta:
        model = NewsArticle
        fields = [
            'id', 'title', 'summary', 'content', 'image', 'image_url', 
            'category', 'source', 'published_at', 'ai_insight', 
            'author', 'author_details', 'comments_count'
        ]
        read_only_fields = ['author']

    def get_comments_count(self, obj):
        return obj.news_comments.count()


class LiveConfigSerializer(serializers.ModelSerializer):
    class Meta:
        model = LiveConfig
        fields = ['id', 'video_url', 'chat_url', 'is_active', 'updated_at']