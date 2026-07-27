"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { ArrowLeft, CheckCircle, XCircle, Trophy, Clock, BookOpen } from "lucide-react";

type Question = {
    id: number;
    prompt: string;
    explanation?: string;
    options: {
        id: number;
        text: string;
        isCorrect: boolean;
    }[];
};

type Quiz = {
    id: number;
    title: string;
    category: string;
    passingScore: number;
    questions: Question[];
};

export default function QuizTakePage() {
    const params = useParams();
    const router = useRouter();
    const quizId = parseInt(params.id as string);

    const [quiz, setQuiz] = useState<Quiz | null>(null);
    const [selected, setSelected] = useState<Record<number, number>>({});
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [result, setResult] = useState<{ score: number; passed: boolean; certificateId?: string } | null>(null);

    useEffect(() => {
        fetchQuiz();
    }, [quizId]);

    const fetchQuiz = async () => {
        try {
            const data = await api.quiz.get(quizId);
            setQuiz(data);
        } catch (err) {
            console.error("Failed to fetch quiz:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        if (!quiz) return;

        setSubmitting(true);
        try {
            const answers: Record<number, number> = {};
            quiz.questions.forEach((q) => {
                const selectedOptionId = selected[q.id];
                if (selectedOptionId !== undefined) {
                    answers[q.id] = selectedOptionId;
                }
            });

            const resultData = await api.quiz.submit(quiz.id, answers);
            setResult(resultData);
            setSubmitted(true);
        } catch (err: any) {
            console.error("Failed to submit quiz:", err);
            alert(err.message || "Failed to submit quiz. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const categoryConfig: Record<string, { color: string; bgColor: string }> = {
        BEGINNER: { color: "text-green-400", bgColor: "bg-green-500/10" },
        INTERMEDIATE: { color: "text-blue-400", bgColor: "bg-blue-500/10" },
        ADVANCED: { color: "text-purple-400", bgColor: "bg-purple-500/10" }
    };

    if (loading) {
        return (
            <div className="space-y-8">
                <div className="h-10 w-64 bg-card rounded animate-pulse" />
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-60 bg-card rounded-xl animate-pulse" />
                    ))}
                </div>
            </div>
        );
    }

    if (!quiz) {
        return (
            <div className="text-center py-20">
                <BookOpen className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">Quiz not found</p>
                <Link href="/dashboard/quiz" className="text-blue-400 hover:underline mt-4 inline-block">
                    ← Back to quizzes
                </Link>
            </div>
        );
    }

    const config = categoryConfig[quiz.category] || categoryConfig.BEGINNER;
    const answeredCount = Object.keys(selected).length;
    const totalQuestions = quiz.questions.length;

    return (
        <div className="space-y-8 font-sans">
            {/* Back Button */}
            <Link
                href="/dashboard/quiz"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Back to Quizzes</span>
            </Link>

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className={`text-xs font-semibold font-mono ${config.color} ${config.bgColor} px-2 py-1 rounded`}>
                            {quiz.category}
                        </span>
                        {!submitted && (
                            <span className="flex items-center gap-1 text-muted-foreground text-sm font-mono">
                                <Clock className="w-4 h-4" />
                                ~10 min
                            </span>
                        )}
                    </div>
                    <h1 className="text-3xl font-bold text-foreground font-display tracking-tight">{quiz.title}</h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="px-4 py-2 rounded-lg bg-card border border-border/40 font-mono">
                        <span className="text-sm text-muted-foreground">
                            Pass: <span className="text-foreground font-semibold">{quiz.passingScore}/{totalQuestions}</span>
                        </span>
                    </div>
                </div>
            </div>

            {/* Result Banner */}
            {result && (
                <div className={`rounded-xl border p-6 ${result.passed
                        ? 'bg-green-500/10 border-green-500/30'
                        : 'bg-red-500/10 border-red-500/30'
                    }`}>
                    <div className="flex items-center gap-4">
                        {result.passed ? (
                          <Trophy className="w-12 h-12 text-green-400" />
                        ) : (
                          <XCircle className="w-12 h-12 text-red-400" />
                        )}
                        <div>
                            <h2 className={`text-xl font-bold font-display tracking-tight ${result.passed ? 'text-green-400' : 'text-red-400'}`}>
                                {result.passed ? 'Quiz Passed: Certification Criteria Met' : 'Certification Criteria Not Met'}
                            </h2>
                            <p className="text-muted-foreground mt-1 text-sm">
                                {result.passed 
                                    ? `You have successfully completed this module. A score of ${result.score}/${totalQuestions} satisfies the passing threshold of ${quiz.passingScore} correct answers. 100 learning points have been credited to your profile.`
                                    : `A score of ${result.score}/${totalQuestions} is below the required passing threshold of ${quiz.passingScore} correct answers. Review the detailed explanations below to strengthen your understanding, then try the assessment again.`
                                }
                            </p>
                            {result.certificateId && (
                                <p className="text-green-400 mt-2 font-mono text-sm">
                                    Certificate Earned ID: {result.certificateId}
                                    {' - '}
                                    <Link href="/dashboard/certificates" className="underline font-sans font-semibold">View Certificates</Link>
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Questions */}
            <div className="space-y-6">
                {quiz.questions.map((q, index) => {
                    const selectedOptionId = selected[q.id];

                    return (
                        <div
                            key={q.id}
                            className="p-6 rounded-2xl bg-card border border-border/40"
                        >
                            <h3 className="text-lg font-semibold text-foreground font-display mb-4">
                                <span className="text-muted-foreground font-mono mr-2">Q{index + 1}.</span>
                                {q.prompt}
                            </h3>

                            <div className="space-y-3">
                                {q.options.map((opt) => {
                                    const isSelected = selectedOptionId === opt.id;
                                    const isCorrect = submitted && opt.isCorrect;
                                    const isWrong = submitted && isSelected && !opt.isCorrect;

                                    return (
                                        <button
                                            key={opt.id}
                                            onClick={() => !submitted && setSelected(prev => ({ ...prev, [q.id]: opt.id }))}
                                            disabled={submitted}
                                            className={`w-full rounded border p-4 text-left transition-all flex items-center justify-between focus-visible:ring-1 focus-visible:ring-foreground/50 focus-visible:outline-none ${isCorrect
                                                    ? 'border-green-500/50 bg-green-500/10'
                                                    : isWrong
                                                        ? 'border-red-500/50 bg-red-500/10'
                                                        : isSelected
                                                            ? 'border-primary bg-primary/10'
                                                            : 'border-border/40 bg-background hover:border-border hover:bg-accent/40 active:scale-[0.995]'
                                                } ${submitted ? 'cursor-default active:scale-100' : 'cursor-pointer'}`}
                                        >
                                            <span className={`text-sm ${isCorrect ? 'text-green-400 font-semibold' : isWrong ? 'text-red-400 font-semibold' : 'text-foreground'}`}>
                                                {opt.text}
                                            </span>
                                            {isCorrect && <CheckCircle className="w-5 h-5 text-green-400" />}
                                            {isWrong && <XCircle className="w-5 h-5 text-red-400" />}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Explanation */}
                            {submitted && q.explanation && (
                                <div className="mt-4 p-4 rounded bg-primary/5 border border-primary/20">
                                    <p className="text-sm text-foreground">
                                        <span className="font-semibold font-display">Explanation:</span> {q.explanation}
                                    </p>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between py-6 border-t border-border/40 sticky bottom-0 bg-background/95 backdrop-blur-sm -mx-4 px-4">
                <div className="text-muted-foreground font-mono text-sm">
                    {submitted
                        ? `Final Score: ${result?.score}/${totalQuestions}`
                        : `Answered: ${answeredCount}/${totalQuestions}`
                    }
                </div>

                {!submitted ? (
                    <button
                        onClick={handleSubmit}
                        disabled={submitting || answeredCount === 0}
                        className="btn-primary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                    >
                        {submitting ? 'Submitting...' : `Submit Quiz (${answeredCount}/${totalQuestions} answered)`}
                    </button>
                ) : (
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => {
                                setSelected({});
                                setSubmitted(false);
                                setResult(null);
                            }}
                            className="btn-secondary px-6 py-3"
                        >
                            Retake Quiz
                        </button>
                        <Link href="/dashboard/quiz">
                            <button className="btn-primary px-6 py-3">
                                Back to Quizzes
                            </button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
