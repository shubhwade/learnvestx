import { BEGINNER_LESSONS } from "./lessons/beginner";
import { INTERMEDIATE_LESSONS } from "./lessons/intermediate";
import { ADVANCED_LESSONS } from "./lessons/advanced";

export type LessonData = {
    title: string;
    category: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
    content: string;
    infographicURL: string | null;
};

export { BEGINNER_LESSONS, INTERMEDIATE_LESSONS, ADVANCED_LESSONS };
export const ALL_LESSONS = [...BEGINNER_LESSONS, ...INTERMEDIATE_LESSONS, ...ADVANCED_LESSONS];
