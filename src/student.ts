type Level = "beginner" | "intermediate" | "advanced";

interface Student {
  id: number;
  name: string;
  isActive: boolean;
  email?: string;
  level: Level;
}
