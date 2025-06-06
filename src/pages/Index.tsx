
import { useState, useCallback } from 'react';
import { Upload, FileText, Brain, Star, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

interface AnalysisResult {
  overallScore: number;
  sections: {
    skills: { score: number; feedback: string; suggestions: string[] };
    experience: { score: number; feedback: string; suggestions: string[] };
    education: { score: number; feedback: string; suggestions: string[] };
    formatting: { score: number; feedback: string; suggestions: string[] };
  };
  strengths: string[];
  improvements: string[];
  keywordMatch: number;
  atsCompatibility: number;
}

const Index = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleFileUpload = useCallback((file: File) => {
    if (file.type === 'application/pdf') {
      setUploadedFile(file);
      analyzeResume(file);
    }
  }, []);

  const analyzeResume = async (file: File) => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis with realistic timing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock analysis result - in real implementation, this would call an AI service
    const mockResult: AnalysisResult = {
      overallScore: 78,
      sections: {
        skills: {
          score: 82,
          feedback: "Strong technical skills section with relevant keywords",
          suggestions: ["Add more specific programming languages", "Include soft skills", "Quantify skill levels"]
        },
        experience: {
          score: 85,
          feedback: "Well-structured experience with clear achievements",
          suggestions: ["Add more quantifiable results", "Include leadership examples", "Expand on recent roles"]
        },
        education: {
          score: 70,
          feedback: "Education section is adequate but could be enhanced",
          suggestions: ["Add relevant coursework", "Include GPA if strong", "Mention academic projects"]
        },
        formatting: {
          score: 75,
          feedback: "Clean formatting with room for improvement",
          suggestions: ["Improve visual hierarchy", "Use consistent fonts", "Add more white space"]
        }
      },
      strengths: [
        "Clear contact information",
        "Relevant work experience",
        "Strong technical skills",
        "Quantified achievements",
        "Professional summary"
      ],
      improvements: [
        "Add more keywords for ATS optimization",
        "Include a stronger opening statement",
        "Expand on leadership experience",
        "Add certifications section",
        "Improve visual design"
      ],
      keywordMatch: 68,
      atsCompatibility: 72
    };
    
    setAnalysisResult(mockResult);
    setIsAnalyzing(false);
  };

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, [handleFileUpload]);

  const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBadgeVariant = (score: number): "default" | "secondary" | "destructive" => {
    if (score >= 80) return "default";
    if (score >= 60) return "secondary";
    return "destructive";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-purple-600" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              AI Resume Analyzer
            </h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Analyze Your Resume with AI
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get instant, comprehensive feedback on your resume with our advanced AI analysis. 
            Upload your PDF and receive detailed insights to improve your job prospects.
          </p>
        </div>

        {/* Upload Section */}
        {!analysisResult && (
          <Card className="max-w-2xl mx-auto mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5" />
                <span>Upload Your Resume</span>
              </CardTitle>
              <CardDescription>
                Upload a PDF file to get started with the analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-purple-400 transition-colors cursor-pointer"
                onDrop={onDrop}
                onDragOver={onDragOver}
                onClick={() => document.getElementById('file-input')?.click()}
              >
                {isAnalyzing ? (
                  <div className="space-y-4">
                    <Brain className="h-12 w-12 text-purple-600 mx-auto animate-pulse" />
                    <div>
                      <p className="text-lg font-medium text-gray-900">Analyzing Resume...</p>
                      <p className="text-gray-600">Our AI is processing your resume</p>
                    </div>
                    <div className="w-64 mx-auto">
                      <Progress value={66} className="h-2" />
                    </div>
                  </div>
                ) : uploadedFile ? (
                  <div className="space-y-2">
                    <FileText className="h-12 w-12 text-green-600 mx-auto" />
                    <p className="text-lg font-medium text-gray-900">{uploadedFile.name}</p>
                    <p className="text-gray-600">File uploaded successfully</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                    <div>
                      <p className="text-lg font-medium text-gray-900">Drop your resume here</p>
                      <p className="text-gray-600">or click to browse files</p>
                    </div>
                  </div>
                )}
              </div>
              <input
                id="file-input"
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
              />
            </CardContent>
          </Card>
        )}

        {/* Analysis Results */}
        {analysisResult && (
          <div className="space-y-8">
            {/* Overall Score */}
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span>Overall Resume Score</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className={`text-4xl font-bold ${getScoreColor(analysisResult.overallScore)}`}>
                      {analysisResult.overallScore}/100
                    </div>
                    <Badge variant={getScoreBadgeVariant(analysisResult.overallScore)}>
                      {analysisResult.overallScore >= 80 ? 'Excellent' : 
                       analysisResult.overallScore >= 60 ? 'Good' : 'Needs Improvement'}
                    </Badge>
                  </div>
                  <Button onClick={() => setAnalysisResult(null)}>
                    Analyze Another Resume
                  </Button>
                </div>
                <Progress value={analysisResult.overallScore} className="h-3" />
                
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium">ATS Compatibility</span>
                    <span className={`font-bold ${getScoreColor(analysisResult.atsCompatibility)}`}>
                      {analysisResult.atsCompatibility}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="font-medium">Keyword Match</span>
                    <span className={`font-bold ${getScoreColor(analysisResult.keywordMatch)}`}>
                      {analysisResult.keywordMatch}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Section Analysis */}
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Section Analysis</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(analysisResult.sections).map(([section, data]) => (
                  <Card key={section}>
                    <CardHeader>
                      <CardTitle className="capitalize flex items-center justify-between">
                        {section}
                        <Badge variant={getScoreBadgeVariant(data.score)}>
                          {data.score}/100
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Progress value={data.score} className="mb-4" />
                      <p className="text-gray-700 mb-4">{data.feedback}</p>
                      <div className="space-y-2">
                        <h4 className="font-medium text-gray-900">Suggestions:</h4>
                        <ul className="space-y-1">
                          {data.suggestions.map((suggestion, index) => (
                            <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                              <TrendingUp className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span>{suggestion}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Strengths and Improvements */}
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-green-700">
                    <CheckCircle className="h-5 w-5" />
                    <span>Strengths</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {analysisResult.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-orange-700">
                    <AlertCircle className="h-5 w-5" />
                    <span>Areas for Improvement</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {analysisResult.improvements.map((improvement, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <AlertCircle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{improvement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
