import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileText,
  BarChart3,
  Brain,
  Briefcase,
  MessageSquare,
  Shield,
  ArrowRight,
  Play,
  Sparkles,
} from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const features = [
  {
    icon: BarChart3,
    title: "ATS Score",
    description: "Get an instant ATS compatibility score to ensure your resume passes automated screening.",
  },
  {
    icon: Brain,
    title: "Resume Summary",
    description: "AI-generated summary highlighting your key strengths and professional profile.",
  },
  {
    icon: Shield,
    title: "Missing Skills",
    description: "Identify critical skills gaps and get recommendations to improve your profile.",
  },
  {
    icon: Briefcase,
    title: "Job Role Prediction",
    description: "AI predicts the best-fit job roles based on your skills and experience.",
  },
  {
    icon: MessageSquare,
    title: "Interview Questions",
    description: "Get personalized interview questions tailored to your resume and target role.",
  },
  {
    icon: Sparkles,
    title: "Strength Analysis",
    description: "Deep analysis of your resume strengths with actionable improvement suggestions.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated background blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-100/20 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-800 mb-8">
              <Sparkles className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                Powered by Advanced AI
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="text-gradient">AI Resume</span>
              <br />
              <span className="text-foreground">Analyzer</span>
            </h1>

            <p className="text-xl text-secondary-500 max-w-2xl mx-auto mb-10 leading-relaxed">
              Upload your resume and instantly receive an AI-powered analysis,
              ATS score, missing skills, resume summary, job role prediction,
              and interview preparation.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register">
                <Button size="lg" className="gap-2">
                  Analyze Resume
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/upload">
                <Button variant="outline" size="lg" className="gap-2">
                  <Play className="w-5 h-5" />
                  View Demo
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Hero Card Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-16 relative"
          >
            <div className="relative mx-auto max-w-4xl">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-blue-600 rounded-2xl blur opacity-20" />
              <div className="relative bg-card border border-border rounded-2xl shadow-soft p-6 md:p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Resume Analysis</h3>
                    <p className="text-sm text-secondary-500">john_doe_resume.pdf</p>
                  </div>
                  <div className="ml-auto">
                    <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                      89% ATS Score
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-secondary-50 dark:bg-secondary-800/50">
                    <p className="text-sm text-secondary-500 mb-1">Skills Match</p>
                    <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                      <div className="bg-primary-500 h-2 rounded-full" style={{ width: "85%" }} />
                    </div>
                    <p className="text-sm font-medium mt-2">85%</p>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary-50 dark:bg-secondary-800/50">
                    <p className="text-sm text-secondary-500 mb-1">Experience</p>
                    <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                      <div className="bg-primary-500 h-2 rounded-full" style={{ width: "92%" }} />
                    </div>
                    <p className="text-sm font-medium mt-2">92%</p>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary-50 dark:bg-secondary-800/50">
                    <p className="text-sm text-secondary-500 mb-1">Formatting</p>
                    <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                      <div className="bg-primary-500 h-2 rounded-full" style={{ width: "78%" }} />
                    </div>
                    <p className="text-sm font-medium mt-2">78%</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-secondary-50/50 dark:bg-secondary-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Powerful <span className="text-gradient">Features</span>
            </h2>
            <p className="text-secondary-500 max-w-2xl mx-auto">
              Everything you need to optimize your resume and land your dream job.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => (
              <motion.div key={feature.title} variants={itemVariants}>
                <Card hover className="h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-secondary-500 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl gradient-primary p-12 text-center"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Optimize Your Resume?
              </h2>
              <p className="text-primary-100 max-w-xl mx-auto mb-8">
                Join thousands of job seekers who have improved their resumes with our AI-powered analysis.
              </p>
              <Link to="/register">
                <Button
                  size="lg"
                  className="bg-white text-primary-600 hover:bg-primary-50 gap-2"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
