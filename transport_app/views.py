from django.shortcuts import render
from django.http import HttpResponse
from django.contrib.auth import authenticate, get_user_model
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from .serializers import RegisterSerializer, MasterOptionSerializer
from .models import MasterOption, Enquiry
from django.core.paginator import Paginator
from django.db.models import Q
import pandas as pd
from .serializers import EnquirySerializer
from .models import Quotation, Item, ItemGroup
from .serializers import QuotationSerializer, ItemSerializer, ItemGroupSerializer





User = get_user_model()

@method_decorator(csrf_exempt, name="dispatch")
class LoginView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")

        if not email or not password:
            return Response(
                {"error": "Email and password are required"},
                status=400
            )

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response(
                {"error": "Email or password is wrong"},
                status=401
            )

        user = authenticate(
            username=user.username,  # 👈 internal mapping
            password=password
        )

        if not user:
            return Response(
                {"error": "Email or password is wrong"},
                status=401
            )

        refresh = RefreshToken.for_user(user)

        response = Response({
            "message": "Login successful",
            "username": user.username,
        })

        response.set_cookie(
            "access",
            str(refresh.access_token),
            httponly=True,
            samesite="Lax",
            secure=False,
            path="/",
        )

        response.set_cookie(
            "refresh",
            str(refresh),
            httponly=True,
            samesite="Lax",
            secure=False,
            path="/",
        )

        return response


@method_decorator(csrf_exempt, name="dispatch")
class RefreshView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):
        refresh_token = request.COOKIES.get("refresh")

        if not refresh_token:
            return Response(status=401)

        try:
            token = RefreshToken(refresh_token)
            access = str(token.access_token)
        except Exception:
            return Response(status=401)

        response = Response({"message": "refreshed"})
        response.set_cookie(
            "access",
            access,
            httponly=True,
            samesite="Lax",
            secure=False,
            path ="/"
        )
        return response


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            "username": request.user.username
        })
    


class LogoutView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]
    def post(self, request):
        response = Response({"message": "Logged out"})
        response.delete_cookie("access")
        response.delete_cookie("refresh")
        return response


def members(request):
    return HttpResponse("Hello world!")
 
 
 
class RegisterAPI(APIView):
    permission_classes = [AllowAny]
 
    def post(self, request):
 
        serializer = RegisterSerializer(data=request.data)
 
        if serializer.is_valid():
            serializer.save()
 
            return Response(
                {"message": "User registered successfully"},
                status=status.HTTP_201_CREATED
            )
 
        return Response(serializer.errors, status=400)



 
class MasterOptionAPIView(APIView):
 
    permission_classes = [IsAuthenticated]
 
    def post(self, request):
        print("Post methid")
        print("REQUEST USER:", request.user)
 
 
        serializer = MasterOptionSerializer(data=request.data)
 
        if serializer.is_valid():
            serializer.save(created_by=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
 
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
 
 
 
class MasterOptionListAPIView(APIView):
    permission_classes = [IsAuthenticated]
 
    def get(self, request):
        option_type = request.query_params.get("type")
        page = int(request.query_params.get("page", 1))
        page_size = int(request.query_params.get("page_size", 20))
        search = request.query_params.get("search", "").strip()
 
        if not option_type:
            return Response(
                {"error": "type parameter is required"},
                status=status.HTTP_400_BAD_REQUEST,
            )
 
        queryset = MasterOption.objects.filter(type=option_type)
 
        # 🔍 SEARCH FILTER
        if search:
            queryset = queryset.filter(value__icontains=search)
 
        queryset = queryset.order_by("value")
 
        paginator = Paginator(queryset, page_size)
        page_obj = paginator.get_page(page)
 
        serializer = MasterOptionSerializer(page_obj.object_list, many=True)
 
        return Response({
            "results": serializer.data,
            "total": paginator.count,
            "page": page,
            "page_size": page_size,
            "search": search,
        })
    
class MasterOptionBulkDeleteAPIView(APIView):
    permission_classes = [IsAuthenticated]
 
    def post(self, request):
        ids = request.data.get("ids", [])
 
        if not ids:
            return Response(
                {"error": "No IDs provided"},
                status=status.HTTP_400_BAD_REQUEST,
            )
 
        deleted_count, _ = MasterOption.objects.filter(
            id__in=ids
        ).delete()
 
        return Response(
            {
                "message": "Records deleted successfully",
                "deleted_count": deleted_count,
            },
            status=status.HTTP_200_OK,
        )
 
 


class MasterOptionBulkUploadAPIView(APIView):
    permission_classes = [IsAuthenticated]
 
    MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB
 
    ALLOWED_HEADERS = {
        "port",
        "airport",
        "cfs",
        "service",
        "packing",
        "container",
        "incoterms",
    }
 
    def post(self, request):
        file = request.FILES.get("file")
 
        # 1️⃣ File existence
        if not file:
            return Response(
                {"error": "No file uploaded"},
                status=status.HTTP_400_BAD_REQUEST,
            )
 
        # 2️⃣ File size validation
        if file.size > self.MAX_FILE_SIZE:
            return Response(
                {"error": "File size should not exceed 10 MB"},
                status=status.HTTP_400_BAD_REQUEST,
            )
 
        # 3️⃣ File type validation
        filename = file.name.lower()
        if not filename.endswith((".xlsx", ".xls", ".csv")):
            return Response(
                {"error": "Only Excel (.xlsx, .xls) or CSV files are allowed"},
                status=status.HTTP_400_BAD_REQUEST,
            )
 
        try:
            # 4️⃣ Read file
            if filename.endswith(".csv"):
                df = pd.read_csv(file)
            else:
                excel = pd.ExcelFile(file)
 
                # 5️⃣ Sheet count validation
                if len(excel.sheet_names) != 1:
                    return Response(
                        {"error": "Excel file must contain only one sheet"},
                        status=status.HTTP_400_BAD_REQUEST,
                    )
 
                df = excel.parse(excel.sheet_names[0])
 
            # 6️⃣ Normalize headers (UPPER → lower)
            df.columns = df.columns.str.strip().str.lower()
 
            uploaded_headers = set(df.columns)
 
            # 7️⃣ Header validation
            extra_headers = uploaded_headers - self.ALLOWED_HEADERS
            missing_headers = self.ALLOWED_HEADERS - uploaded_headers
 
            if extra_headers:
                return Response(
                    {
                        "error": f"Invalid column(s): {', '.join(sorted(extra_headers))}. "
                                 f"Allowed columns are: {', '.join(sorted(self.ALLOWED_HEADERS))}"
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )
 
            if missing_headers:
                return Response(
                    {
                        "error": f"Missing required column(s): {', '.join(sorted(missing_headers))}"
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )
 
            # 8️⃣ Save data
            created_count = 0
 
            for _, row in df.iterrows():
                for field in self.ALLOWED_HEADERS:
                    value = str(row.get(field)).strip()
 
                    if value and value.lower() != "nan":
                        MasterOption.objects.create(
                            type=field,
                            value=value,
                            created_by=request.user,
                        )
                        created_count += 1
 
            return Response(
                {
                    "message": "Bulk upload successful",
                    "records_created": created_count,
                },
                status=status.HTTP_201_CREATED,
            )
 
        except Exception as e:
            return Response(
                {"error": f"Error processing file: {str(e)}"},
                status=status.HTTP_400_BAD_REQUEST,
            )
 
class EnquiryCreateView(APIView):

    def post(self, request):

        serializer = EnquirySerializer(
            data=request.data,
            context={"request": request}   # ⭐ IMPORTANT
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

from rest_framework.generics import ListAPIView

    
class UserEnquiryListView(ListAPIView):
    serializer_class = EnquirySerializer

    def get_queryset(self):
        return Enquiry.objects.filter(
            created_by=self.request.user
        ).order_by("-created_at")
    

class AllEnquiryListView(ListAPIView):
    queryset = Enquiry.objects.all().order_by("-created_at")
    serializer_class = EnquirySerializer

from rest_framework.generics import RetrieveUpdateAPIView


class EnquiryDetailView(RetrieveUpdateAPIView):
    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer


class QuotationListCreateAPIView(APIView):

    # GET - List all quotations
    def get(self, request):
        quotations = Quotation.objects.all()
        serializer = QuotationSerializer(quotations, many=True)
        return Response(serializer.data)

    # POST - Create new quotation
    def post(self, request):
        serializer = QuotationSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Quotation

class NextQuotationIdAPIView(APIView):
    def get(self, request):
        last = Quotation.objects.order_by('-quotation_id').first()

        if last:
            next_id = str(int(last.quotation_id) + 1)
        else:
            next_id = "10000"

        return Response({"quotation_id": next_id})

class QuotationDetailAPIView(APIView):

    # Helper method
    def get_object(self, pk):
        try:
            return Quotation.objects.get(pk=pk)
        except Quotation.DoesNotExist:
            return None

    # GET single quotation
    def get(self, request, pk):
        quotation = self.get_object(pk)
        if not quotation:
            return Response({"error": "Not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = QuotationSerializer(quotation)
        return Response(serializer.data)

    # PUT - Update quotation
    def put(self, request, pk):
        quotation = self.get_object(pk)
        if not quotation:
            return Response({"error": "Not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = QuotationSerializer(quotation, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # DELETE - Delete quotation
    def delete(self, request, pk):
        quotation = self.get_object(pk)
        if not quotation:
            return Response({"error": "Not found"}, status=status.HTTP_404_NOT_FOUND)

        quotation.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
    

class ItemGroupListCreateAPIView(APIView):

    def get(self, request):
        groups = ItemGroup.objects.all()
        serializer = ItemGroupSerializer(groups, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = ItemGroupSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ItemGroupDetailAPIView(APIView):

    def get_object(self, pk):
        try:
            return ItemGroup.objects.get(pk=pk)
        except ItemGroup.DoesNotExist:
            return None

    def get(self, request, pk):
        group = self.get_object(pk)
        if not group:
            return Response(status=status.HTTP_404_NOT_FOUND)

        serializer = ItemGroupSerializer(group)
        return Response(serializer.data)

    def put(self, request, pk):
        group = self.get_object(pk)
        if not group:
            return Response(status=status.HTTP_404_NOT_FOUND)

        serializer = ItemGroupSerializer(group, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        group = self.get_object(pk)
        if not group:
            return Response(status=status.HTTP_404_NOT_FOUND)

        group.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# -------------------------------
# Item APIs
# -------------------------------
class ItemListCreateAPIView(APIView):

    def get(self, request):
        items = Item.objects.select_related("item_group").all()
        serializer = ItemSerializer(items, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = ItemSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ItemDetailAPIView(APIView):

    def get_object(self, pk):
        try:
            return Item.objects.get(pk=pk)
        except Item.DoesNotExist:
            return None

    def get(self, request, pk):
        item = self.get_object(pk)
        if not item:
            return Response(status=status.HTTP_404_NOT_FOUND)

        serializer = ItemSerializer(item)
        return Response(serializer.data)

    def put(self, request, pk):
        item = self.get_object(pk)
        if not item:
            return Response(status=status.HTTP_404_NOT_FOUND)

        serializer = ItemSerializer(item, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        item = self.get_object(pk)
        if not item:
            return Response(status=status.HTTP_404_NOT_FOUND)

        item.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
