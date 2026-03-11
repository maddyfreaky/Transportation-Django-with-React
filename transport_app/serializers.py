
 
import re
from django.contrib.auth.models import User
from rest_framework import serializers
from .models import MasterOption
from .models import Enquiry, Cargo, Routing, ShippingInfo
from .models import Quotation,ItemGroup,Item
 
 
class RegisterSerializer(serializers.Serializer):
 
    username = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
 
    company = serializers.CharField()
    contact = serializers.RegexField(
        regex=r'^\+?\d{8,15}$',
        error_messages={
            'invalid': 'Enter valid phone number (8-15 digits, numbers only, optional +)'
        }
    )    
    address = serializers.CharField()
 
    # ========================
    # Email validation
    # ========================
    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already exists")
        return value
   
   
 
    # ========================
    # Username validation
    # ========================
    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("Username already exists")
        return value
 
    # ========================
    # Password strength validation
    # ========================
    def validate_password(self, value):
        pattern = r'^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$'
 
        if not re.match(pattern, value):
            raise serializers.ValidationError(
                "Password must be 8+ chars with uppercase, lowercase, number & special character"
            )
 
        return value
 
    # ========================
    # CREATE USER ONLY
    # Profile + Group handled by signals
    # ========================
    def create(self, validated_data):
 
        # ✅ create user only
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"]
        )
 
        # ✅ profile already auto-created by signal
        # just update extra fields
        user.profile.company = validated_data["company"]
        user.profile.contact = validated_data["contact"]
        user.profile.address = validated_data["address"]
        user.profile.save()
 
        return user
 
 


 
class MasterOptionSerializer(serializers.ModelSerializer):
 
    class Meta:
        model = MasterOption
        fields = "__all__"
        read_only_fields = ["created_by", "created_at"]
 
    def validate(self, attrs):
        option_type = attrs.get("type")
        value = attrs.get("value")
 
        if MasterOption.objects.filter(
            type=option_type,
            value__iexact=value
        ).exists():
            raise serializers.ValidationError(
                f"{option_type.title()} '{value}' already exists"
            )
 
        return attrs
 
 
class RoutingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Routing
        exclude = ["enquiry"]


class CargoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cargo
        exclude = ["enquiry"]

from .utils import generate_enquiry_number

class ShippingInfoSerializer(serializers.ModelSerializer):

    class Meta:
        model = ShippingInfo
        exclude = ["enquiry"]


class EnquirySerializer(serializers.ModelSerializer):

    cargo = CargoSerializer(many=True, required=False)
    routing = RoutingSerializer(many=True, required=False)
    shipping_info = ShippingInfoSerializer(required=False)

    class Meta:
        model = Enquiry
        fields = "__all__"

    def create(self, validated_data):

        cargo_data = validated_data.pop("cargo", [])
        routing_data = validated_data.pop("routing", [])
        shipping_data = validated_data.pop("shipping_info", None)

        request = self.context["request"]

        enquiry = Enquiry.objects.create(
            enquiry_number=generate_enquiry_number(),
            created_by=request.user,
            **validated_data
        )

        if shipping_data:
            ShippingInfo.objects.create(
                enquiry=enquiry,
                **shipping_data
            )

        for item in cargo_data:
            Cargo.objects.create(enquiry=enquiry, **item)

        for route in routing_data:
            Routing.objects.create(enquiry=enquiry, **route)

        return enquiry
    

class QuotationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Quotation
        fields = '__all__'


class ItemGroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = ItemGroup
        fields = "__all__"


class ItemSerializer(serializers.ModelSerializer):

    item_group_name = serializers.ReadOnlyField(source="item_group.group_name")

    class Meta:
        model = Item

        fields = "__all__"

    


 