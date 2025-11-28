import { motion } from "framer-motion";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart,
} from "recharts";
import { GraduationCap, Award, TrendingUp, BookOpen } from "lucide-react";

// Mock student data
const studentInfo = {
  name: "Rahul Sharma",
  rollNumber: "CS2021-045",
  enrollmentNumber: "EN2021CS045",
  program: "Bachelor of Technology",
  branch: "Computer Science and Engineering",
  admissionYear: 2021,
  currentSemester: 6,
  currentYear: "3rd Year",
};

// Mock semester results
const semesterResults = [
  {
    semester: 1,
    sgpa: 8.5,
    cgpa: 8.5,
    credits: 24,
    subjects: [
      { code: "CS101", name: "Programming Fundamentals", grade: "A", credits: 4, marks: 85 },
      { code: "MA101", name: "Mathematics I", grade: "B+", credits: 4, marks: 78 },
      { code: "PH101", name: "Physics", grade: "A-", credits: 3, marks: 82 },
      { code: "CH101", name: "Chemistry", grade: "B", credits: 3, marks: 75 },
      { code: "HS101", name: "Communication Skills", grade: "A", credits: 2, marks: 88 },
      { code: "CS102", name: "Data Structures", grade: "A", credits: 4, marks: 87 },
      { code: "CS103", name: "Computer Organization", grade: "B+", credits: 4, marks: 79 },
    ],
  },
  {
    semester: 2,
    sgpa: 8.7,
    cgpa: 8.6,
    credits: 24,
    subjects: [
      { code: "CS201", name: "Object Oriented Programming", grade: "A", credits: 4, marks: 86 },
      { code: "MA201", name: "Mathematics II", grade: "A-", credits: 4, marks: 83 },
      { code: "CS202", name: "Database Management Systems", grade: "A", credits: 4, marks: 89 },
      { code: "CS203", name: "Digital Logic Design", grade: "B+", credits: 3, marks: 80 },
      { code: "CS204", name: "Discrete Mathematics", grade: "A-", credits: 3, marks: 84 },
      { code: "HS201", name: "Professional Ethics", grade: "A", credits: 2, marks: 90 },
      { code: "CS205", name: "Web Technologies", grade: "A", credits: 4, marks: 88 },
    ],
  },
  {
    semester: 3,
    sgpa: 9.1,
    cgpa: 8.8,
    credits: 24,
    subjects: [
      { code: "CS301", name: "Algorithm Design", grade: "A+", credits: 4, marks: 92 },
      { code: "CS302", name: "Operating Systems", grade: "A", credits: 4, marks: 87 },
      { code: "CS303", name: "Computer Networks", grade: "A", credits: 4, marks: 88 },
      { code: "CS304", name: "Software Engineering", grade: "A-", credits: 3, marks: 85 },
      { code: "MA301", name: "Probability & Statistics", grade: "A", credits: 3, marks: 86 },
      { code: "CS305", name: "System Programming", grade: "A", credits: 3, marks: 89 },
      { code: "CS306", name: "Microprocessors", grade: "A-", credits: 3, marks: 84 },
    ],
  },
  {
    semester: 4,
    sgpa: 9.3,
    cgpa: 9.0,
    credits: 24,
    subjects: [
      { code: "CS401", name: "Machine Learning", grade: "A+", credits: 4, marks: 93 },
      { code: "CS402", name: "Compiler Design", grade: "A", credits: 4, marks: 88 },
      { code: "CS403", name: "Distributed Systems", grade: "A", credits: 4, marks: 90 },
      { code: "CS404", name: "Information Security", grade: "A", credits: 3, marks: 87 },
      { code: "CS405", name: "Cloud Computing", grade: "A+", credits: 3, marks: 91 },
      { code: "CS406", name: "Mobile Computing", grade: "A", credits: 3, marks: 89 },
      { code: "CS407", name: "Project Management", grade: "A-", credits: 3, marks: 85 },
    ],
  },
  {
    semester: 5,
    sgpa: 9.2,
    cgpa: 9.1,
    credits: 24,
    subjects: [
      { code: "CS501", name: "Artificial Intelligence", grade: "A+", credits: 4, marks: 94 },
      { code: "CS502", name: "Big Data Analytics", grade: "A", credits: 4, marks: 88 },
      { code: "CS503", name: "Blockchain Technology", grade: "A", credits: 4, marks: 90 },
      { code: "CS504", name: "Internet of Things", grade: "A", credits: 3, marks: 87 },
      { code: "CS505", name: "Deep Learning", grade: "A+", credits: 3, marks: 92 },
      { code: "CS506", name: "Cybersecurity", grade: "A", credits: 3, marks: 89 },
      { code: "CS507", name: "Research Methodology", grade: "A-", credits: 3, marks: 86 },
    ],
  },
  {
    semester: 6,
    sgpa: 9.4,
    cgpa: 9.2,
    credits: 24,
    subjects: [
      { code: "CS601", name: "Advanced Algorithms", grade: "A+", credits: 4, marks: 95 },
      { code: "CS602", name: "Computer Graphics", grade: "A", credits: 4, marks: 89 },
      { code: "CS603", name: "Natural Language Processing", grade: "A+", credits: 4, marks: 93 },
      { code: "CS604", name: "Quantum Computing", grade: "A", credits: 3, marks: 88 },
      { code: "CS605", name: "Edge Computing", grade: "A", credits: 3, marks: 90 },
      { code: "CS606", name: "DevOps", grade: "A+", credits: 3, marks: 91 },
      { code: "CS607", name: "Capstone Project", grade: "A+", credits: 3, marks: 94 },
    ],
  },
];

// Chart data
const semesterChartData = semesterResults.map((sem) => ({
  semester: `Sem ${sem.semester}`,
  SGPA: sem.sgpa,
  CGPA: sem.cgpa,
}));

// Grade distribution data
const gradeDistribution = semesterResults.reduce((acc, sem) => {
  sem.subjects.forEach((subject) => {
    acc[subject.grade] = (acc[subject.grade] || 0) + 1;
  });
  return acc;
}, {} as Record<string, number>);

const gradeChartData = Object.entries(gradeDistribution).map(([grade, count]) => ({
  grade,
  count,
}));

// Subject performance data (top subjects by marks)
const allSubjects = semesterResults.flatMap((sem) =>
  sem.subjects.map((sub) => ({
    ...sub,
    semester: sem.semester,
  }))
);

const topSubjects = [...allSubjects]
  .sort((a, b) => b.marks - a.marks)
  .slice(0, 10)
  .map((sub) => ({
    name: sub.name.length > 20 ? sub.name.substring(0, 20) + "..." : sub.name,
    marks: sub.marks,
    grade: sub.grade,
  }));

// Marks distribution histogram data
const marksRanges = [
  { range: "90-100", count: 0 },
  { range: "80-89", count: 0 },
  { range: "70-79", count: 0 },
  { range: "60-69", count: 0 },
  { range: "Below 60", count: 0 },
];

allSubjects.forEach((subject) => {
  if (subject.marks >= 90) marksRanges[0].count++;
  else if (subject.marks >= 80) marksRanges[1].count++;
  else if (subject.marks >= 70) marksRanges[2].count++;
  else if (subject.marks >= 60) marksRanges[3].count++;
  else marksRanges[4].count++;
});

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

const chartConfig = {
  SGPA: {
    label: "SGPA",
    color: "hsl(var(--chart-1))",
  },
  CGPA: {
    label: "CGPA",
    color: "hsl(var(--chart-2))",
  },
  marks: {
    label: "Marks",
    color: "hsl(var(--chart-3))",
  },
  count: {
    label: "Count",
    color: "hsl(var(--chart-4))",
  },
};

const Academic = () => {
  const currentSemesterData = semesterResults.find(
    (sem) => sem.semester === studentInfo.currentSemester
  );

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Student Info Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-border/50">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl mb-2">{studentInfo.name}</CardTitle>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                    <div>
                      <span className="font-medium">Roll Number:</span> {studentInfo.rollNumber}
                    </div>
                    <div>
                      <span className="font-medium">Enrollment:</span> {studentInfo.enrollmentNumber}
                    </div>
                    <div>
                      <span className="font-medium">Program:</span> {studentInfo.program}
                    </div>
                    <div>
                      <span className="font-medium">Branch:</span> {studentInfo.branch}
                    </div>
                    <div>
                      <span className="font-medium">Current Year:</span> {studentInfo.currentYear}
                    </div>
                    <div>
                      <span className="font-medium">Current Semester:</span> Semester {studentInfo.currentSemester}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Current CGPA</div>
                    <div className="text-4xl font-bold text-primary">
                      {currentSemesterData?.cgpa.toFixed(2)}
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-lg px-4 py-1">
                    <Award className="h-4 w-4 mr-2" />
                    Excellent
                  </Badge>
                </div>
              </div>
            </CardHeader>
          </Card>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Credits</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {semesterResults.reduce((sum, sem) => sum + sem.credits, 0)}
                </div>
                <p className="text-xs text-muted-foreground">Completed</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Current SGPA</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {currentSemesterData?.sgpa.toFixed(2)}
                </div>
                <p className="text-xs text-muted-foreground">Semester {studentInfo.currentSemester}</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Subjects</CardTitle>
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{allSubjects.length}</div>
                <p className="text-xs text-muted-foreground">Across all semesters</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Average Marks</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(allSubjects.reduce((sum, sub) => sum + sub.marks, 0) / allSubjects.length).toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground">Overall performance</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Charts Section */}
        <Tabs defaultValue="performance" className="space-y-4">
          <TabsList>
            <TabsTrigger value="performance">Performance Trend</TabsTrigger>
            <TabsTrigger value="grades">Grade Distribution</TabsTrigger>
            <TabsTrigger value="subjects">Subject Analysis</TabsTrigger>
            <TabsTrigger value="histogram">Marks Distribution</TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Semester-wise Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig}>
                    <AreaChart data={semesterChartData}>
                      <defs>
                        <linearGradient id="colorSGPA" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorCGPA" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="semester" />
                      <YAxis domain={[7, 10]} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="SGPA"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={3}
                        fill="url(#colorSGPA)"
                        dot={{ r: 6, fill: "hsl(var(--chart-1))", strokeWidth: 2 }}
                        activeDot={{ r: 8 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="CGPA"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={3}
                        fill="url(#colorCGPA)"
                        dot={{ r: 6, fill: "hsl(var(--chart-2))", strokeWidth: 2 }}
                        activeDot={{ r: 8 }}
                      />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="grades" className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Grade Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[400px]">
                    <PieChart>
                      <Pie
                        data={gradeChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ grade, percent }) => `${grade}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {gradeChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="subjects" className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Top 10 Subjects by Marks</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig}>
                    <BarChart data={topSubjects} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" domain={[0, 100]} />
                      <YAxis dataKey="name" type="category" width={150} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="marks" fill="hsl(var(--chart-3))" />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="histogram" className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Marks Distribution Histogram</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig}>
                    <BarChart data={marksRanges}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="range" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="count" fill="hsl(var(--chart-4))" />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>

        {/* Semester Results Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>All Semester Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {semesterResults.map((semester) => (
                  <div key={semester.semester} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">
                        Semester {semester.semester}
                      </h3>
                      <div className="flex gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">SGPA: </span>
                          <span className="font-semibold">{semester.sgpa.toFixed(2)}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">CGPA: </span>
                          <span className="font-semibold">{semester.cgpa.toFixed(2)}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Credits: </span>
                          <span className="font-semibold">{semester.credits}</span>
                        </div>
                      </div>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left p-2">Subject Code</th>
                            <th className="text-left p-2">Subject Name</th>
                            <th className="text-center p-2">Credits</th>
                            <th className="text-center p-2">Marks</th>
                            <th className="text-center p-2">Grade</th>
                          </tr>
                        </thead>
                        <tbody>
                          {semester.subjects.map((subject, idx) => (
                            <tr key={idx} className="border-b hover:bg-muted/50">
                              <td className="p-2 font-mono">{subject.code}</td>
                              <td className="p-2">{subject.name}</td>
                              <td className="p-2 text-center">{subject.credits}</td>
                              <td className="p-2 text-center">{subject.marks}</td>
                              <td className="p-2 text-center">
                                <Badge
                                  variant={
                                    subject.grade === "A+" || subject.grade === "A"
                                      ? "default"
                                      : subject.grade === "A-"
                                      ? "secondary"
                                      : "outline"
                                  }
                                >
                                  {subject.grade}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default Academic;

