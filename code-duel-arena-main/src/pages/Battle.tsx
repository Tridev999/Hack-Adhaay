import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Swords, Clock, CheckCircle2, XCircle, User, UserCheck, ArrowRight, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type BattleState = "loading" | "waiting" | "battle";

interface Question {
  id: number;
  title: string;
  description: string;
  example: { input: string; output: string; explanation: string };
  constraints: string[];
  testCases: Array<{ input: any[]; expectedOutput: number }>;
  starterCode: string;
}

const questions: Question[] = [
  {
    id: 1,
    title: "Maximum Subarray",
    description: "Given an array of integers, find the maximum sum of a contiguous subarray.",
    example: {
      input: "[-2, 1, -3, 4, -1, 2, 1, -5, 4]",
      output: "6",
      explanation: "[4, -1, 2, 1] has the largest sum = 6"
    },
    constraints: [
      "1 ≤ nums.length ≤ 10^5",
      "-10^4 ≤ nums[i] ≤ 10^4"
    ],
    testCases: [
      { input: [-2, 1, -3, 4, -1, 2, 1, -5, 4], expectedOutput: 6 },
      { input: [1], expectedOutput: 1 },
      { input: [5, 4, -1, 7, 8], expectedOutput: 23 },
      { input: [-1], expectedOutput: -1 },
      { input: [-2, -1], expectedOutput: -1 },
      { input: [1, 2, 3, 4, 5], expectedOutput: 15 },
      { input: [-1, -2, -3, -4], expectedOutput: -1 },
      { input: [1, -2, 3, -4, 5], expectedOutput: 5 },
      { input: [0, 0, 0, 0], expectedOutput: 0 },
      { input: [10, -5, 8, -2, 3], expectedOutput: 14 }
    ],
    starterCode: `function maxSubArray(nums) {
    // Write your solution here
    
}`
  },
  {
    id: 2,
    title: "Two Sum",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    example: {
      input: "nums = [2,7,11,15], target = 9",
      output: "[0,1]",
      explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
    },
    constraints: [
      "2 ≤ nums.length ≤ 10^4",
      "-10^9 ≤ nums[i] ≤ 10^9",
      "-10^9 ≤ target ≤ 10^9"
    ],
    testCases: [
      { input: [[2, 7, 11, 15], 9], expectedOutput: [0, 1] },
      { input: [[3, 2, 4], 6], expectedOutput: [1, 2] },
      { input: [[3, 3], 6], expectedOutput: [0, 1] },
      { input: [[1, 5, 3, 7], 8], expectedOutput: [1, 3] },
      { input: [[-1, -2, -3, -4, -5], -8], expectedOutput: [2, 4] }
    ],
    starterCode: `function twoSum(nums, target) {
    // Write your solution here
    
}`
  },
  {
    id: 3,
    title: "Best Time to Buy and Sell Stock",
    description: "You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.",
    example: {
      input: "[7,1,5,3,6,4]",
      output: "5",
      explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5."
    },
    constraints: [
      "1 ≤ prices.length ≤ 10^5",
      "0 ≤ prices[i] ≤ 10^4"
    ],
    testCases: [
      { input: [7, 1, 5, 3, 6, 4], expectedOutput: 5 },
      { input: [7, 6, 4, 3, 1], expectedOutput: 0 },
      { input: [1, 2], expectedOutput: 1 },
      { input: [2, 4, 1], expectedOutput: 2 },
      { input: [3, 2, 6, 5, 0, 3], expectedOutput: 4 }
    ],
    starterCode: `function maxProfit(prices) {
    // Write your solution here
    
}`
  },
  {
    id: 4,
    title: "Contains Duplicate",
    description: "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
    example: {
      input: "[1,2,3,1]",
      output: "true",
      explanation: "1 appears twice in the array"
    },
    constraints: [
      "1 ≤ nums.length ≤ 10^5",
      "-10^9 ≤ nums[i] ≤ 10^9"
    ],
    testCases: [
      { input: [1, 2, 3, 1], expectedOutput: true },
      { input: [1, 2, 3, 4], expectedOutput: false },
      { input: [1, 1, 1, 3, 3, 4, 3, 2, 4, 2], expectedOutput: true },
      { input: [1], expectedOutput: false },
      { input: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], expectedOutput: false }
    ],
    starterCode: `function containsDuplicate(nums) {
    // Write your solution here
    
}`
  },
  {
    id: 5,
    title: "Product of Array Except Self",
    description: "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].",
    example: {
      input: "[1,2,3,4]",
      output: "[24,12,8,6]",
      explanation: "answer[0] = 2*3*4 = 24, answer[1] = 1*3*4 = 12, etc."
    },
    constraints: [
      "2 ≤ nums.length ≤ 10^5",
      "-30 ≤ nums[i] ≤ 30"
    ],
    testCases: [
      { input: [[1, 2, 3, 4]], expectedOutput: [24, 12, 8, 6] },
      { input: [[-1, 1, 0, -3, 3]], expectedOutput: [0, 0, 9, 0, 0] },
      { input: [[2, 3]], expectedOutput: [3, 2] },
      { input: [[1, 0]], expectedOutput: [0, 1] },
      { input: [[1, 2, 3]], expectedOutput: [6, 3, 2] }
    ],
    starterCode: `function productExceptSelf(nums) {
    // Write your solution here
    
}`
  }
];

const Battle = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [state, setState] = useState<BattleState>("loading");
  const [timeRemaining, setTimeRemaining] = useState(3600); // 60 minutes in seconds
  const [user1Progress, setUser1Progress] = useState(0);
  const [user2Progress, setUser2Progress] = useState(0);
  const [opponentName, setOpponentName] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [code, setCode] = useState("");
  const [testResults, setTestResults] = useState<{ passed: number; total: number }>({ passed: 0, total: 0 });
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Prevent body scroll when battle page is active
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  // Simulate loading phase
  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setState("waiting");
      // Simulate sending battle request to all users
      simulateBattleRequest();
    }, 3000); // 3 seconds loading animation

    return () => clearTimeout(loadingTimer);
  }, []);

  // Simulate opponent accepting after waiting
  useEffect(() => {
    if (state === "waiting") {
      const acceptTimer = setTimeout(() => {
        setOpponentName("Opponent");
        setState("battle");
        startBattle();
      }, 5000); // Wait 5 seconds for opponent to accept

      return () => clearTimeout(acceptTimer);
    }
  }, [state]);

  const simulateBattleRequest = () => {
    // In a real app, this would send a request via Supabase Realtime or similar
    console.log("Battle request sent to all users");
  };

  const startBattle = () => {
    // Start timer countdown
    timerIntervalRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          if (timerIntervalRef.current) {
            clearInterval(timerIntervalRef.current);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Initialize code with first question's starter code
    if (questions.length > 0) {
      setCode(questions[0].starterCode);
      setTestResults({ passed: 0, total: questions[0].testCases.length });
    }
  };

  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, []);

  // Update code when question changes
  useEffect(() => {
    if (state === "battle" && questions[currentQuestionIndex]) {
      setCode(questions[currentQuestionIndex].starterCode);
      setTestResults({ passed: 0, total: questions[currentQuestionIndex].testCases.length });
    }
  }, [currentQuestionIndex, state]);

  const runTestCases = async () => {
    if (isRunningTests) return;
    
    setIsRunningTests(true);
    const currentQuestion = questions[currentQuestionIndex];
    let passed = 0;

    try {
      // Function names for each question
      const funcNames = ['maxSubArray', 'twoSum', 'maxProfit', 'containsDuplicate', 'productExceptSelf'];
      const funcName = funcNames[currentQuestion.id - 1];
      
      // Create an isolated scope and execute the user's code
      const scope: any = {};
      const wrappedCode = `
        ${code}
        return ${funcName};
      `;
      
      let testFunction: any;
      try {
        // Try to get the function from the executed code
        const funcFactory = new Function(wrappedCode);
        testFunction = funcFactory();
      } catch (e) {
        // Alternative: execute code and access function from scope
        try {
          new Function('scope', `${code}; scope.fn = ${funcName};`)(scope);
          testFunction = scope.fn;
        } catch (e2) {
          throw new Error(`Could not execute code. Make sure function ${funcName} is defined correctly.`);
        }
      }
      
      if (!testFunction || typeof testFunction !== 'function') {
        throw new Error(`Function ${funcName} not found or is not a function.`);
      }
      
      for (const testCase of currentQuestion.testCases) {
        try {
          let result;
          
          // Handle different function signatures based on question
          if (currentQuestion.id === 1) {
            // maxSubArray(nums)
            result = testFunction(testCase.input);
          } else if (currentQuestion.id === 2) {
            // twoSum(nums, target)
            result = testFunction(testCase.input[0], testCase.input[1]);
          } else if (currentQuestion.id === 3) {
            // maxProfit(prices)
            result = testFunction(testCase.input);
          } else if (currentQuestion.id === 4) {
            // containsDuplicate(nums)
            result = testFunction(testCase.input);
          } else if (currentQuestion.id === 5) {
            // productExceptSelf(nums)
            result = testFunction(testCase.input[0]);
          } else {
            result = testFunction(testCase.input);
          }

          // Compare results (handle array comparison for question 2 and 5)
          let isPassed = false;
          if (Array.isArray(result) && Array.isArray(testCase.expectedOutput)) {
            // For arrays, check if they contain the same elements (order may vary for twoSum)
            if (currentQuestion.id === 2) {
              // For twoSum, order doesn't matter as long as indices are correct
              const sortedResult = [...result].sort();
              const sortedExpected = [...testCase.expectedOutput].sort();
              isPassed = sortedResult.length === sortedExpected.length &&
                        sortedResult.every((val, idx) => val === sortedExpected[idx]);
            } else {
              // For productExceptSelf, order matters
              isPassed = result.length === testCase.expectedOutput.length &&
                        result.every((val, idx) => val === testCase.expectedOutput[idx]);
            }
          } else {
            isPassed = result === testCase.expectedOutput;
          }

          if (isPassed) {
            passed++;
          }
        } catch (error) {
          // Test case failed due to error
          console.error("Test case error:", error);
        }
      }
    } catch (error) {
      // Code execution error
      console.error("Code execution error:", error);
    }

    setTestResults({ passed, total: currentQuestion.testCases.length });
    setIsRunningTests(false);

    // Update progress if all tests pass
    if (passed === currentQuestion.testCases.length) {
      const newProgress = currentQuestionIndex + 1;
      setUser1Progress(newProgress);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      // Reset test results for new question
      setTestResults({ passed: 0, total: questions[currentQuestionIndex + 1].testCases.length });
    }
  };

  const handleSubmitTest = () => {
    setShowSubmitDialog(true);
  };

  const confirmSubmitTest = async () => {
    // Stop all timers
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
    
    // Calculate final score
    const finalScore = user1Progress;
    const totalQuestions = questions.length;
    const percentage = Math.round((finalScore / totalQuestions) * 100);
    
    // Increment battle count in database
    try {
      if (user?.id) {
        // First, get the current total_battles count
        const { data: profileData, error: fetchError } = await supabase
          .from("profiles")
          .select("total_battles")
          .eq("user_id", user.id)
          .single();

        if (fetchError) {
          console.error("Error fetching profile:", fetchError);
        } else {
          // Increment the total_battles count
          const currentBattles = profileData?.total_battles || 0;
          const { error: updateError } = await supabase
            .from("profiles")
            .update({ total_battles: currentBattles + 1 })
            .eq("user_id", user.id);

          if (updateError) {
            console.error("Error updating battle count:", updateError);
          }
        }
      }
    } catch (error) {
      console.error("Error updating battle count:", error);
    }
    
    // Show completion message and navigate
    alert(`Test Submitted Successfully!\n\nYou completed ${finalScore} out of ${totalQuestions} questions.\nFinal Score: ${percentage}%`);
    
    // Navigate back to dashboard or home
    navigate("/dashboard");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Loading state - Two swords fighting animation
  if (state === "loading") {
    return (
      <div className="fixed inset-0 z-50 bg-background flex items-center justify-center">
        <div className="text-center space-y-8">
          <div className="relative w-64 h-64 mx-auto">
            {/* Sword 1 */}
            <Swords
              className="absolute top-1/2 left-1/2 w-24 h-24 text-primary animate-[swing-left_1s_ease-in-out_infinite]"
              style={{
                transform: "translate(-60%, -50%)",
                transformOrigin: "center",
              }}
            />
            {/* Sword 2 */}
            <Swords
              className="absolute top-1/2 left-1/2 w-24 h-24 text-accent animate-[swing-right_1s_ease-in-out_infinite]"
              style={{
                transform: "translate(60%, -50%) rotate(180deg)",
                transformOrigin: "center",
              }}
            />
            {/* Clash effect */}
            <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-primary rounded-full animate-ping transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-foreground">Preparing Battle...</h2>
            <p className="text-muted-foreground">Setting up your coding arena</p>
          </div>
        </div>
        <style>{`
          @keyframes swing-left {
            0%, 100% { transform: translate(-60%, -50%) rotate(-15deg); }
            50% { transform: translate(-50%, -50%) rotate(15deg); }
          }
          @keyframes swing-right {
            0%, 100% { transform: translate(60%, -50%) rotate(195deg); }
            50% { transform: translate(50%, -50%) rotate(165deg); }
          }
        `}</style>
      </div>
    );
  }

  // Waiting for opponent state
  if (state === "waiting") {
    return (
      <div className="fixed inset-0 z-50 bg-background flex items-center justify-center">
        <div className="text-center space-y-8 max-w-md mx-auto px-4">
          <div className="relative w-48 h-48 mx-auto">
            <div className="absolute inset-0 flex items-center justify-center">
              <Swords className="w-32 h-32 text-primary animate-pulse" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 border-4 border-primary/30 rounded-full animate-ping" />
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-foreground">Waiting for Opponent</h2>
            <p className="text-muted-foreground">
              Your battle request has been sent to all available users. Waiting for someone to accept...
            </p>
            <div className="flex items-center justify-center gap-2 text-primary">
              <UserCheck className="w-5 h-5 animate-pulse" />
              <span className="text-sm font-medium">Searching for opponent...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Battle interface - Full screen proctored
  return (
    <div className="fixed inset-0 z-50 bg-background overflow-hidden">
      {/* Header with Timer and Progress */}
      <div className="h-20 border-b border-border bg-card/95 backdrop-blur-sm flex items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <span className="text-2xl font-bold font-mono text-foreground">
              {formatTime(timeRemaining)}
            </span>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                {user?.email?.split("@")[0] || "You"}
              </span>
            </div>
            <div className="w-32">
              <Progress value={(user1Progress / 5) * 100} className="h-2" />
            </div>
            <span className="text-sm text-muted-foreground min-w-[60px]">
              {Math.floor(user1Progress)}/5
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-foreground">
              {opponentName || "Opponent"}
            </span>
          </div>
          <div className="w-32">
            <Progress value={(user2Progress / 5) * 100} className="h-2" />
          </div>
          <span className="text-sm text-muted-foreground min-w-[60px]">
            {Math.floor(user2Progress)}/5
          </span>
        </div>
      </div>

      {/* Main Battle Area */}
      <div className="h-[calc(100vh-5rem)] flex flex-col">
        {/* Battle Status Banner */}
        <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border-b border-border py-4 px-6">
          <div className="flex items-center justify-center gap-3">
            <Swords className="w-6 h-6 text-primary animate-pulse" />
            <h1 className="text-2xl font-bold text-foreground">
              Coding Battle Started!
            </h1>
            <Swords className="w-6 h-6 text-accent animate-pulse" />
          </div>
        </div>

        {/* Coding Interface */}
        <div className="flex-1 grid grid-cols-2 gap-4 p-6 overflow-hidden">
          {/* Question Panel */}
          <div className="bg-card border border-border rounded-lg p-6 overflow-y-auto">
            {questions[currentQuestionIndex] && (
              <>
                <h2 className="text-xl font-bold mb-4 text-foreground">
                  Question {questions[currentQuestionIndex].id}: {questions[currentQuestionIndex].title}
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>{questions[currentQuestionIndex].description}</p>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="font-semibold text-foreground mb-2">Example:</p>
                    <p>Input: {questions[currentQuestionIndex].example.input}</p>
                    <p>Output: {questions[currentQuestionIndex].example.output}</p>
                    <p>Explanation: {questions[currentQuestionIndex].example.explanation}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-foreground">Constraints:</p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      {questions[currentQuestionIndex].constraints.map((constraint, idx) => (
                        <li key={idx}>{constraint}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Code Editor Panel */}
          <div className="bg-card border border-border rounded-lg flex flex-col overflow-hidden">
            <div className="border-b border-border px-4 py-2 bg-muted/30">
              <span className="text-sm font-medium text-foreground">Your Solution</span>
            </div>
            <div className="flex-1 p-4 bg-[#1e1e1e] overflow-hidden flex">
              <Textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="flex-1 w-full bg-[#1e1e1e] text-[#d4d4d4] font-mono text-sm border-none resize-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
                placeholder="Write your code here..."
                style={{ 
                  fontFamily: "monospace",
                  overflow: "auto"
                }}
              />
            </div>
            <div className="border-t border-border px-4 py-3 bg-muted/30">
              {testResults.passed === testResults.total && testResults.total > 0 && (
                <div className="mb-3 p-2 bg-green-500/10 border border-green-500/20 rounded-md">
                  <div className="flex items-center gap-2 text-green-500 text-xs font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>All test cases passed! You can proceed to the next question.</span>
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {testResults.passed === testResults.total && testResults.total > 0 ? (
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
                  )}
                  <span className={`text-xs font-medium ${testResults.passed === testResults.total && testResults.total > 0 ? 'text-green-500' : 'text-muted-foreground'}`}>
                    Test Cases: {testResults.passed}/{testResults.total} passed
                  </span>
                </div>
                <Button 
                  size="sm" 
                  variant="default"
                  onClick={runTestCases}
                  disabled={isRunningTests}
                >
                  {isRunningTests ? "Running..." : "Run Tests"}
                </Button>
              </div>
              <div className="flex items-center gap-2 justify-end">
                {currentQuestionIndex < questions.length - 1 ? (
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={handleNextQuestion}
                    disabled={testResults.passed !== testResults.total || testResults.total === 0}
                    className="gap-1"
                  >
                    <ArrowRight className="w-4 h-4" />
                    Next Question
                  </Button>
                ) : null}
                <Button 
                  size="sm" 
                  variant="default"
                  onClick={handleSubmitTest}
                  className="bg-primary hover:bg-primary/90 gap-1"
                >
                  <Send className="w-4 h-4" />
                  Submit Test
                </Button>
              </div>
            </div>
            
            {/* Submit Confirmation Dialog */}
            <AlertDialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Submit Test?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to submit your test? You have completed {user1Progress} out of {questions.length} questions.
                    {user1Progress < questions.length && (
                      <span className="block mt-2 text-amber-500 font-medium">
                        You still have {questions.length - user1Progress} question(s) remaining.
                      </span>
                    )}
                    <span className="block mt-2">This action cannot be undone.</span>
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={confirmSubmitTest} className="bg-primary hover:bg-primary/90">
                    Submit Test
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>

      {/* Proctoring Indicator */}
      <div className="absolute top-24 right-6 bg-destructive/90 text-destructive-foreground px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2">
        <div className="w-2 h-2 bg-destructive-foreground rounded-full animate-pulse" />
        Proctored Mode Active
      </div>
    </div>
  );
};

export default Battle;

