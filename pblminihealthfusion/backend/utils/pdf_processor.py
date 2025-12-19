import PyPDF2
import pdfplumber
from typing import Optional
import io

class PDFProcessor:
    """Process and extract text from PDF files"""
    
    @staticmethod
    def extract_text_pypdf2(file_content: bytes) -> str:
        """Extract text using PyPDF2"""
        try:
            pdf_file = io.BytesIO(file_content)
            pdf_reader = PyPDF2.PdfReader(pdf_file)
            text = ""
            for page in pdf_reader.pages:
                text += page.extract_text() + "\n"
            return text.strip()
        except Exception as e:
            print(f"PyPDF2 extraction error: {e}")
            return ""
    
    @staticmethod
    def extract_text_pdfplumber(file_content: bytes) -> str:
        """Extract text using pdfplumber (better for tables)"""
        try:
            pdf_file = io.BytesIO(file_content)
            text = ""
            with pdfplumber.open(pdf_file) as pdf:
                for page in pdf.pages:
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
            return text.strip()
        except Exception as e:
            print(f"pdfplumber extraction error: {e}")
            return ""
    
    @staticmethod
    def extract_text(file_content: bytes) -> str:
        """Extract text using best available method"""
        # Try pdfplumber first (better for medical reports with tables)
        text = PDFProcessor.extract_text_pdfplumber(file_content)
        
        # Fallback to PyPDF2 if pdfplumber fails
        if not text:
            text = PDFProcessor.extract_text_pypdf2(file_content)
        
        return text if text else "Unable to extract text from PDF"

pdf_processor = PDFProcessor()
