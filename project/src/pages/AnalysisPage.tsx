import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Download,
  Upload,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  Briefcase,
  MessageSquare,
  TrendingUp,
  Award,
  FileText,
} from "lucide-react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import CircularScore from "../components/ui/CircularScore";
import Accordion from "../components/ui/Accordion";
import Badge from "../components/ui/Badge";

const mockAnalysis = {
  atsScore: 89,
  summary:
    "You have a strong Java backend profile with Spring Boot and PostgreSQL experience. Your resume demonstrates solid technical depth and project experience.",
  strengths: [
    "Strong backend development skills with Java and Spring Boot",
    "Good database experience with PostgreSQL and MySQL",
    "Clear project descriptions with quantifiable results",
    "Relevant certifications and education background",
  ],
  weaknesses: [
    "Limited cloud platform experience (AWS/GCP)",
    "Missing containerization skills (Docker/Kubernetes)",
    "No frontend framework experience mentioned",
    "Resume could benefit from more action verbs",
  ],
  missingSkills: ["React", "Docker", "Kubernetes", "AWS", "GraphQL", "CI/CD"],
  grammarSuggestions: [
    "Change 'responsible for' to more active verbs like 'developed', 'implemented'",
    "Fix inconsistent tense usage in experience section",
    "Remove redundant phrases to improve conciseness",
  ],
  formattingSuggestions: [
    "Use consistent bullet point styling throughout",
    "Ensure proper spacing between sections",
    "Consider using a two-column layout for skills",
  ],
  keywordMatch: 78,
  jobRolePrediction: {
    role: "Backend Java Developer",
    confidence: 92,
  },
  careerSuggestions: [
    "Consider learning cloud platforms like AWS or Azure",
    "Add containerization skills (Docker) to your toolkit",
    "Explore microservices architecture patterns",
    "Contribute to open-source Java projects",
  ],
  interviewQuestions: [
    {
      id: "1",
      title: "Tell me about a challenging bug you fixed in a Spring Boot application",
      content:
        "Focus on your debugging process, tools used (like logs, profilers), and how you prevented similar issues. Mention specific Spring Boot features if relevant.",
    },
    {
      id: "2",
      title: "How do you handle database migrations in production?",
      content:
        "Discuss tools like Flyway or Liquibase, your rollback strategy, and how you ensure zero-downtime deployments. Mention testing migrations in staging.",
    },
    {
      id: "3",
      title: "Explain the difference between REST and GraphQL APIs",
      content:
        "Cover over-fetching/under-fetching, single endpoint vs multiple, strong typing with schemas, and when to choose each approach.",
    },
    {
      id: "4",
      title: "How do you ensure code quality in your projects?",
      content:
        "Mention code reviews, static analysis tools (SonarQube), unit/integration testing, CI/CD pipelines, and coding standards.",
    },
  ],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function AnalysisPage() {
  const { id } = useParams();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analysis Results</h1>
          <p className="text-secondary-500 mt-1">
            Detailed AI-powered resume analysis
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Download Report
          </Button>
          <Link to="/upload">
            <Button className="gap-2">
              <Upload className="w-4 h-4" />
              Upload Another
            </Button>
          </Link>
        </div>
      </div>

      {/* Score Card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Card className="flex flex-col md:flex-row items-center gap-8 p-8">
          <motion.div variants={itemVariants}>
            <CircularScore score={mockAnalysis.atsScore} size={180} />
          </motion.div>
          <div className="flex-1 space-y-4">
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold mb-2">Resume Summary</h3>
              <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
                {mockAnalysis.summary}
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300">
                <Award className="w-4 h-4" />
                <span className="text-sm font-medium">Strong Profile</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-medium">
                  Keyword Match: {mockAnalysis.keywordMatch}%
                </span>
              </div>
            </motion.div>
          </div>
        </Card>
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strengths */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <h3 className="font-semibold">Strengths</h3>
            </div>
            <ul className="space-y-3">
              {mockAnalysis.strengths.map((strength, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    {strength}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>

        {/* Weaknesses */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <h3 className="font-semibold">Weaknesses</h3>
            </div>
            <ul className="space-y-3">
              {mockAnalysis.weaknesses.map((weakness, i) => (
                <li key={i} className="flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    {weakness}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>

      {/* Missing Skills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold">Missing Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {mockAnalysis.missingSkills.map((skill) => (
              <Badge key={skill} variant="warning">
                {skill}
              </Badge>
            ))}
          </div>
          <p className="text-sm text-secondary-500 mt-4">
            Consider adding these skills to your resume or learning them to improve
            your profile.
          </p>
        </Card>
      </motion.div>

      {/* Grammar & Formatting */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-blue-500" />
              <h3 className="font-semibold">Grammar Suggestions</h3>
            </div>
            <ul className="space-y-3">
              {mockAnalysis.grammarSuggestions.map((suggestion, i) => (
                <li
                  key={i}
                  className="text-sm text-secondary-600 dark:text-secondary-400 bg-secondary-50 dark:bg-secondary-800/30 p-3 rounded-xl"
                >
                  {suggestion}
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-purple-500" />
              <h3 className="font-semibold">Formatting Suggestions</h3>
            </div>
            <ul className="space-y-3">
              {mockAnalysis.formattingSuggestions.map((suggestion, i) => (
                <li
                  key={i}
                  className="text-sm text-secondary-600 dark:text-secondary-400 bg-secondary-50 dark:bg-secondary-800/30 p-3 rounded-xl"
                >
                  {suggestion}
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>

      {/* Job Role Prediction */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold">Job Role Prediction</h3>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-1">
              <p className="text-2xl font-bold text-gradient">
                {mockAnalysis.jobRolePrediction.role}
              </p>
              <p className="text-secondary-500 mt-1">
                AI confidence: {mockAnalysis.jobRolePrediction.confidence}%
              </p>
            </div>
            <div className="w-full md:w-48">
              <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${mockAnalysis.jobRolePrediction.confidence}%`,
                  }}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="gradient-primary h-3 rounded-full"
                />
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Career Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <h3 className="font-semibold">Career Suggestions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {mockAnalysis.careerSuggestions.map((suggestion, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl bg-secondary-50 dark:bg-secondary-800/30"
              >
                <Lightbulb className="w-4 h-4 text-primary-500 mt-0.5 shrink-0" />
                <span className="text-sm text-secondary-600 dark:text-secondary-400">
                  {suggestion}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Interview Questions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold">Interview Questions</h3>
          </div>
          <Accordion
            items={mockAnalysis.interviewQuestions.map((q) => ({
              id: q.id,
              title: q.title,
              content: (
                <div className="bg-primary-50 dark:bg-primary-900/10 p-4 rounded-xl">
                  <p className="text-sm text-secondary-700 dark:text-secondary-300 leading-relaxed">
                    {q.content}
                  </p>
                </div>
              ),
            }))}
          />
        </Card>
      </motion.div>
    </div>
  );
}
