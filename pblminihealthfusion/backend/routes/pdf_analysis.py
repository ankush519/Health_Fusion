from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional
from utils.pdf_processor import pdf_processor
from utils.gemini_client import gemini_client
from models.report import Report
from database import get_db
from sqlalchemy.orm import Session
import os
import uuid

router = APIRouter(prefix="/api/reports", tags=["pdf-analysis"])

class ReportAnalysisResponse(BaseModel):
    report_id: int
    filename: str
    summary: str
    key_findings: list
    concerns: list
    recommendations: list

@router.post("/upload", response_model=ReportAnalysisResponse)
async def upload_and_analyze_report(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """Upload and analyze a medical report PDF"""
    try:
        # Validate file type
        if not file.filename.endswith('.pdf'):
            raise HTTPException(status_code=400, detail="Only PDF files are allowed")
        
        # Read file content
        file_content = await file.read()
        
        # Extract text from PDF
        extracted_text = pdf_processor.extract_text(file_content)
        
        if not extracted_text or extracted_text == "Unable to extract text from PDF":
            raise HTTPException(
                status_code=400,
                detail="Unable to extract text from PDF. Please ensure the PDF is not scanned or encrypted."
            )
        
        # Analyze with Gemini
        analysis = await gemini_client.analyze_pdf_content(extracted_text)
        
        # Save file (optional - for now we'll just store the analysis)
        file_id = str(uuid.uuid4())
        upload_dir = "uploads"
        os.makedirs(upload_dir, exist_ok=True)
        file_path = os.path.join(upload_dir, f"{file_id}_{file.filename}")
        
        with open(file_path, "wb") as f:
            f.write(file_content)
        
        # Save to database
        report = Report(
            filename=file.filename,
            file_path=file_path,
            extracted_text=extracted_text[:5000],  # Store first 5000 chars
            analysis=analysis
        )
        db.add(report)
        db.commit()
        db.refresh(report)
        
        return ReportAnalysisResponse(
            report_id=report.id,
            filename=report.filename,
            summary=analysis.get("summary", "Analysis completed"),
            key_findings=analysis.get("key_findings", []),
            concerns=analysis.get("concerns", []),
            recommendations=analysis.get("recommendations", [])
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing report: {str(e)}")

@router.get("/{report_id}", response_model=ReportAnalysisResponse)
async def get_report_analysis(report_id: int, db: Session = Depends(get_db)):
    """Get analysis of a previously uploaded report"""
    try:
        report = db.query(Report).filter(Report.id == report_id).first()
        
        if not report:
            raise HTTPException(status_code=404, detail="Report not found")
        
        analysis = report.analysis or {}
        
        return ReportAnalysisResponse(
            report_id=report.id,
            filename=report.filename,
            summary=analysis.get("summary", ""),
            key_findings=analysis.get("key_findings", []),
            concerns=analysis.get("concerns", []),
            recommendations=analysis.get("recommendations", [])
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching report: {str(e)}")

@router.get("/")
async def list_reports(db: Session = Depends(get_db)):
    """List all uploaded reports"""
    try:
        reports = db.query(Report).order_by(Report.created_at.desc()).all()
        
        return {
            "reports": [
                {
                    "id": report.id,
                    "filename": report.filename,
                    "created_at": report.created_at.isoformat(),
                    "has_analysis": report.analysis is not None
                }
                for report in reports
            ]
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error listing reports: {str(e)}")
