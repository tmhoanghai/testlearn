export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type QuizType = 'multiple-choice' | 'guess-output' | 'drag-drop';

export interface Quiz {
  id: string;
  type?: QuizType;
  question: string;
  codeSnippet?: string;
  options: string[];
  answerIndex: number;
  codeTemplate?: string;
  dragOptions?: string[];
  correctAnswers?: string[];
  explanation?: string;
  difficulty: Difficulty;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface Practice {
  id: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  template: string;
  testCases: TestCase[];
  solution?: string;
  isBoss?: boolean;
  hint?: string;
}

export interface CodeExample {
  title: string;
  code: string;
  description: string;
  output?: string;
}

export interface LessonContent {
  story?: string;
  concept: string;
  example: string;
  idea: string;
  code: string;
  output?: string;
  explanation: string;
  simpleExplanation?: string;
  whenToUse: string;
  commonMistakes: string;
  quickTips: string;
  steps?: { line: number; explanation: string; variables?: Record<string, string> }[];
  examplePractice?: Practice;
  examples?: CodeExample[];
}

export interface Lesson {
  id: string;
  title: string;
  category: string;
  content: LessonContent;
  quizzes: Quiz[];
  practices: Practice[];
}

export const CATEGORIES = [
  "C++ BASIC",
  "LOOPS",
  "ARRAYS",
  "DATA STRUCTURES",
  "SORT",
  "GRAPH",
  "PREFIX SUM",
  "FREQUENCY",
  "SEARCH"
];

const ALL_PRACTICES: Record<string, Practice[]> = {
  "l1": [
    {
      id: "l1_p1",
      title: "Tính tổng hai số",
      difficulty: "Easy",
      description: "Chào mừng bạn đến với bài tập đầu tiên! Hãy viết chương trình nhập vào hai số nguyên a và b từ bàn phím. Sau đó, hãy tính tổng của chúng và sử dụng lệnh 'cout' để in kết quả ra màn hình. Đừng quên thêm dấu chấm phẩy ';' ở cuối mỗi câu lệnh nhé!",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Bước 1: Khai báo hai biến số nguyên a và b\n    // Bước 2: Dùng 'cin' để nhập giá trị cho a và b\n    // Bước 3: Dùng 'cout' để in ra tổng a + b\n    \n    return 0;\n}",
      testCases: [
        { input: "5 10", expectedOutput: "15" },
        { input: "-2 7", expectedOutput: "5" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a + b;\n    return 0;\n}",
      hint: "Sử dụng 'cin >> a >> b;' để nhập dữ liệu và 'cout << a + b;' để in tổng ra màn hình. Nhớ dùng thư viện <iostream> và 'using namespace std;'."
    },
    {
      id: "l1_p2",
      title: "Diện tích hình chữ nhật",
      difficulty: "Easy",
      description: "Nhập vào chiều dài (d) và chiều rộng (r) của hình chữ nhật. Tính diện tích của nó (Công thức: S = d * r).",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "4 5", expectedOutput: "20" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int d, r;\n    cin >> d >> r;\n    cout << d * r;\n    return 0;\n}",
      hint: "Diện tích hình chữ nhật bằng chiều dài nhân với chiều rộng."
    },
    {
      id: "l1_p3",
      title: "Chu vi hình tròn",
      difficulty: "Medium",
      description: "Nhập bán kính r (số thực) từ bàn phím. Hãy tính chu vi hình tròn. \nCông thức tính chu vi: C = 2 * 3.14 * r. \nLưu ý: Sử dụng kiểu dữ liệu 'double' để tính toán chính xác và in kết quả ra màn hình bằng 'cout'.",
      template: "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    // Bước 1: Khai báo biến r kiểu double\n    // Bước 2: Nhập r từ bàn phím\n    // Bước 3: Tính và in ra 2 * 3.14 * r\n    \n    return 0;\n}",
      testCases: [
        { input: "5", expectedOutput: "31.40" }
      ],
      solution: "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    double r;\n    cin >> r;\n    cout << fixed << setprecision(2) << 2 * 3.14 * r;\n    return 0;\n}",
      hint: "Sử dụng công thức: C = 2 * 3.14 * r. Đừng quên dùng 'cout' để in kết quả. Dùng 'fixed' và 'setprecision(2)' từ thư viện <iomanip> để in ra đúng 2 chữ số thập phân."
    },
    {
      id: "l1_p4",
      title: "Hoán đổi giá trị",
      difficulty: "Medium",
      description: "Nhập vào 2 số nguyên a và b. Hãy hoán đổi giá trị của chúng (a thành b và b thành a) rồi in ra màn hình.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "1 2", expectedOutput: "2 1" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    int temp = a; a = b; b = temp;\n    cout << a << \" \" << b;\n    return 0;\n}",
      hint: "Bạn có thể dùng một biến trung gian 'temp' để giữ giá trị của a trước khi gán b cho a."
    },
    {
      id: "l1_p5",
      title: "Khoảng cách 2 điểm",
      difficulty: "Hard",
      description: "Nhập tọa độ của hai điểm (x1, y1) và (x2, y2). Tính khoảng cách giữa chúng.\nCông thức: d = sqrt((x2-x1)^2 + (y2-y1)^2).",
      template: "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "0 0 3 4", expectedOutput: "5.00" }
      ],
      solution: "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    double x1, y1, x2, y2;\n    cin >> x1 >> y1 >> x2 >> y2;\n    double d = sqrt(pow(x2-x1, 2) + pow(y2-y1, 2));\n    cout << fixed << setprecision(2) << d;\n    return 0;\n}",
      hint: "Sử dụng hàm 'sqrt()' và 'pow()' từ thư viện <cmath>."
    }
  ],
  "l2": [
    {
      id: "l2_p1",
      title: "Kiểm tra số âm dương",
      difficulty: "Easy",
      description: "Nhập một số nguyên n. In ra 'DUONG' nếu n > 0, 'AM' nếu n < 0, và 'KHONG' nếu n = 0.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    // Viết code tại đây\n    return 0;\n}",
      testCases: [
        { input: "5", expectedOutput: "DUONG" },
        { input: "-3", expectedOutput: "AM" },
        { input: "0", expectedOutput: "KHONG" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    if (n > 0) cout << \"DUONG\";\n    else if (n < 0) cout << \"AM\";\n    else cout << \"KHONG\";\n    return 0;\n}",
      hint: "Sử dụng cấu trúc if-else if-else để kiểm tra 3 trường hợp của n."
    },
    {
      id: "l2_p2",
      title: "Tìm số lớn nhất",
      difficulty: "Medium",
      description: "Nhập vào 3 số nguyên a, b, c. Hãy tìm và in ra số lớn nhất trong 3 số đó.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b, c;\n    cin >> a >> b >> c;\n    // Viết code tại đây\n    return 0;\n}",
      testCases: [
        { input: "5 10 3", expectedOutput: "10" },
        { input: "100 20 50", expectedOutput: "100" }
      ],
      solution: "#include <iostream>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int a, b, c;\n    cin >> a >> b >> c;\n    cout << max({a, b, c});\n    return 0;\n}",
      hint: "Bạn có thể dùng hàm max(a, max(b, c)) hoặc dùng if-else để so sánh từng cặp."
    }
  ],
  "l2_switch": [
    {
      id: "l2_s_p1",
      title: "Máy tính đơn giản",
      difficulty: "Medium",
      description: "Nhập 2 số nguyên a, b và một ký tự phép toán (+, -, *, /). In ra kết quả phép tính tương ứng. Nếu phép toán không hợp lệ, không in gì cả.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    char op;\n    cin >> a >> b >> op;\n    // Dùng switch(op) để xử lý các trường hợp\n    return 0;\n}",
      testCases: [
        { input: "10 5 +", expectedOutput: "15" },
        { input: "10 5 -", expectedOutput: "5" },
        { input: "10 5 *", expectedOutput: "50" },
        { input: "10 5 /", expectedOutput: "2" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    char op;\n    cin >> a >> b >> op;\n    switch(op) {\n        case '+': cout << a + b; break;\n        case '-': cout << a - b; break;\n        case '*': cout << a * b; break;\n        case '/': if(b != 0) cout << a / b; break;\n    }\n    return 0;\n}",
      hint: "Sử dụng switch(op) và các case '+', '-', '*', '/'."
    }
  ],
  "loop_1": [
    {
      id: "loop_1_p1",
      title: "In dãy số từ 1 đến N",
      difficulty: "Easy",
      description: "Hãy viết chương trình nhập vào một số nguyên dương N. Sử dụng vòng lặp for để in ra các số từ 1 đến N, mỗi số cách nhau bởi một dấu cách.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    // Viết vòng lặp for tại đây\n    return 0;\n}",
      testCases: [
        { input: "5", expectedOutput: "1 2 3 4 5" },
        { input: "3", expectedOutput: "1 2 3" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    for (int i = 1; i <= n; i++) cout << i << \" \";\n    return 0;\n}",
      hint: "Sử dụng 'for (int i = 1; i <= n; i++)' và in ra 'i'."
    }
  ],
  "loop_2": [
    {
      id: "loop_2_p1",
      title: "Tính tổng các chữ số",
      difficulty: "Medium",
      description: "Nhập vào một số nguyên dương N. Sử dụng vòng lặp while để tính tổng các chữ số của N.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int sum = 0;\n    // Viết vòng lặp while tại đây\n    cout << sum;\n    return 0;\n}",
      testCases: [
        { input: "123", expectedOutput: "6" },
        { input: "45", expectedOutput: "9" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, sum = 0;\n    cin >> n;\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    cout << sum;\n    return 0;\n}",
      hint: "Sử dụng 'n % 10' để lấy chữ số cuối và 'n / 10' để bỏ chữ số cuối."
    }
  ],
  "loop_3": [
    {
      id: "loop_3_p1",
      title: "Vẽ hình vuông dấu sao",
      difficulty: "Medium",
      description: "Nhập vào một số nguyên dương N. Hãy in ra một hình vuông kích thước N x N bằng các dấu sao '*'.",
      template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    // Viết vòng lặp lồng nhau tại đây\n    return 0;\n}",
      testCases: [
        { input: "2", expectedOutput: "**\n**" },
        { input: "3", expectedOutput: "***\n***\n***" }
      ],
      solution: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++) cout << \"*\";\n        cout << endl;\n    }\n    return 0;\n}",
      hint: "Vòng lặp ngoài điều khiển số hàng, vòng lặp trong điều khiển số cột."
    }
  ],
  "l3": [
    {
      "id": "l3_p1",
      "title": "Tính giai thừa",
      "difficulty": "Easy",
      "description": "Viết hàm đệ quy tính n!",
      "template": "#include <iostream>\nusing namespace std;\n\nint factorial(int n) {\n    // Viết code tại đây\n}\n\nint main() {\n    int n; cin >> n;\n    cout << factorial(n);\n    return 0;\n}",
      "testCases": [
        {
          "input": "5",
          "expectedOutput": "120"
        }
      ],
      "solution": "int factorial(int n) { if (n == 0) return 1; return n * factorial(n - 1); }"
    },
    {
      "id": "l3_p2",
      "title": "Số Fibonacci",
      "difficulty": "Easy",
      "description": "Viết hàm đệ quy tìm số Fibonacci thứ n",
      "template": "#include <iostream>\nusing namespace std;\n\nint fibonacci(int n) {\n    // Viết code tại đây\n}\n\nint main() {\n    int n; cin >> n;\n    cout << fibonacci(n);\n    return 0;\n}",
      "testCases": [
        {
          "input": "6",
          "expectedOutput": "8"
        }
      ],
      "solution": "int fibonacci(int n) { if (n <= 1) return n; return fibonacci(n - 1) + fibonacci(n - 2); }"
    },
    {
      "id": "l3_p3",
      "title": "Tính tổng 1..n",
      "difficulty": "Easy",
      "description": "Viết hàm đệ quy tính tổng từ 1 đến n",
      "template": "#include <iostream>\nusing namespace std;\n\nint sum(int n) {\n    // Viết code tại đây\n}\n\nint main() {\n    int n; cin >> n;\n    cout << sum(n);\n    return 0;\n}",
      "testCases": [
        {
          "input": "10",
          "expectedOutput": "55"
        }
      ],
      "solution": "int sum(int n) { if (n == 1) return 1; return n + sum(n - 1); }"
    },
    {
      "id": "l3_p4",
      "title": "Đếm số chữ số",
      "difficulty": "Medium",
      "description": "Viết hàm đệ quy đếm số chữ số của số nguyên dương n",
      "template": "#include <iostream>\nusing namespace std;\n\nint countDigits(int n) {\n    // Viết code tại đây\n}\n\nint main() {\n    int n; cin >> n;\n    cout << countDigits(n);\n    return 0;\n}",
      "testCases": [
        {
          "input": "12345",
          "expectedOutput": "5"
        }
      ],
      "solution": "int countDigits(int n) { if (n < 10) return 1; return 1 + countDigits(n / 10); }"
    },
    {
      "id": "l3_p5",
      "title": "Tính a^b",
      "difficulty": "Medium",
      "description": "Viết hàm đệ quy tính a mũ b",
      "template": "#include <iostream>\nusing namespace std;\n\nlong long power(int a, int b) {\n    // Viết code tại đây\n}\n\nint main() {\n    int a, b; cin >> a >> b;\n    cout << power(a, b);\n    return 0;\n}",
      "testCases": [
        {
          "input": "2 10",
          "expectedOutput": "1024"
        }
      ],
      "solution": "long long power(int a, int b) { if (b == 0) return 1; return a * power(a, b - 1); }"
    }
  ],
  "l4": [
    {
      "id": "l4_p1",
      "title": "Đảo ngược chuỗi",
      "difficulty": "Easy",
      "description": "Sử dụng stack để đảo ngược một chuỗi",
      "template": "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s; cin >> s;\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "hello",
          "expectedOutput": "olleh"
        }
      ],
      "solution": "stack<char> st; for(char c : s) st.push(c); while(!st.empty()) { cout << st.top(); st.pop(); }"
    },
    {
      "id": "l4_p2",
      "title": "Kiểm tra ngoặc hợp lệ",
      "difficulty": "Medium",
      "description": "Kiểm tra chuỗi ngoặc () có hợp lệ không",
      "template": "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s; cin >> s;\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "(())()",
          "expectedOutput": "YES"
        }
      ],
      "solution": "stack<char> st; for(char c : s) { if(c == '(') st.push(c); else { if(st.empty()) { cout << \"NO\"; return 0; } st.pop(); } } cout << (st.empty() ? \"YES\" : \"NO\");"
    },
    {
      "id": "l4_p3",
      "title": "Thập phân sang nhị phân",
      "difficulty": "Easy",
      "description": "Dùng stack chuyển số thập phân sang nhị phân",
      "template": "#include <iostream>\n#include <stack>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "13",
          "expectedOutput": "1101"
        }
      ],
      "solution": "stack<int> st; while(n > 0) { st.push(n % 2); n /= 2; } while(!st.empty()) { cout << st.top(); st.pop(); }"
    },
    {
      "id": "l4_p4",
      "title": "Xóa phần tử kề nhau trùng lặp",
      "difficulty": "Medium",
      "description": "Xóa các ký tự kề nhau giống nhau",
      "template": "#include <iostream>\n#include <stack>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    string s; cin >> s;\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "abbaca",
          "expectedOutput": "ca"
        }
      ],
      "solution": "stack<char> st; for(char c : s) { if(!st.empty() && st.top() == c) st.pop(); else st.push(c); } string res = \"\"; while(!st.empty()) { res += st.top(); st.pop(); } reverse(res.begin(), res.end()); cout << res;"
    },
    {
      "id": "l4_p5",
      "title": "Tính giá trị biểu thức hậu tố",
      "difficulty": "Hard",
      "description": "Tính giá trị biểu thức hậu tố (chỉ có số 1 chữ số và +, -, *)",
      "template": "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s; cin >> s;\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "23*5+",
          "expectedOutput": "11"
        }
      ],
      "solution": "stack<int> st; for(char c : s) { if(isdigit(c)) st.push(c - '0'); else { int val1 = st.top(); st.pop(); int val2 = st.top(); st.pop(); if(c == '+') st.push(val2 + val1); else if(c == '-') st.push(val2 - val1); else if(c == '*') st.push(val2 * val1); } } cout << st.top();"
    }
  ],
  "l5": [
    {
      id: "l5_p1",
      title: "Số nhị phân 1..n",
      difficulty: "Easy",
      description: "Liệt kê n số nhị phân đầu tiên.",
      template: "#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3", expectedOutput: "1 10 11 " }
      ],
      solution: "#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    queue<string> q;\n    q.push(\"1\");\n    while(n--) {\n        string s = q.front(); q.pop();\n        cout << s << \" \";\n        q.push(s + \"0\");\n        q.push(s + \"1\");\n    }\n    return 0;\n}"
    },
    {
      id: "l5_p2",
      title: "Đảo k phần tử đầu",
      difficulty: "Easy",
      description: "Đảo ngược k phần tử đầu tiên của hàng đợi.",
      template: "#include <iostream>\n#include <queue>\n#include <stack>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5 3\n1 2 3 4 5", expectedOutput: "3 2 1 4 5 " }
      ],
      solution: "#include <iostream>\n#include <queue>\n#include <stack>\nusing namespace std;\n\nint main() {\n    int n, k; cin >> n >> k;\n    queue<int> q; stack<int> st;\n    for(int i=0; i<n; i++) { int x; cin >> x; q.push(x); }\n    for(int i=0; i<k; i++) { st.push(q.front()); q.pop(); }\n    while(!st.empty()) { q.push(st.top()); st.pop(); }\n    for(int i=0; i<n-k; i++) { q.push(q.front()); q.pop(); }\n    while(!q.empty()) { cout << q.front() << \" \"; q.pop(); }\n    return 0;\n}"
    },
    {
      id: "l5_p3",
      title: "Số 0 và 9",
      difficulty: "Medium",
      description: "Tìm số nhỏ nhất chỉ chứa 0 và 9 chia hết cho n.",
      template: "#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "7", expectedOutput: "9009" }
      ],
      solution: "#include <iostream>\n#include <queue>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    queue<string> q;\n    q.push(\"9\");\n    while(!q.empty()) {\n        string s = q.front(); q.pop();\n        long long val = stoll(s);\n        if(val % n == 0) { cout << s; return 0; }\n        q.push(s + \"0\");\n        q.push(s + \"9\");\n    }\n    return 0;\n}"
    },
    {
      id: "l5_p4",
      title: "BFS cơ bản",
      difficulty: "Medium",
      description: "Duyệt BFS từ đỉnh 1 của đồ thị.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3 2\n1 2\n1 3", expectedOutput: "1 2 3 " }
      ]
    },
    {
      id: "l5_p5",
      title: "Đường đi ngắn nhất",
      difficulty: "Hard",
      description: "Tìm số bước ngắn nhất từ (0,0) đến (n-1, m-1) trong ma trận 0-1 (1 là vật cản).",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3 3\n0 0 0\n1 1 0\n0 0 0", expectedOutput: "4" }
      ]
    }
  ],
  "l7": [
    {
      "id": "l7_p1",
      "title": "Sắp xếp mảng tăng dần",
      "difficulty": "Easy",
      "description": "Dùng Bubble Sort sắp xếp mảng tăng dần",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5\n5 3 4 1 2",
          "expectedOutput": "1 2 3 4 5 "
        }
      ],
      "solution": "for(int i=0; i<n-1; i++) for(int j=0; j<n-i-1; j++) if(a[j] > a[j+1]) swap(a[j], a[j+1]); for(int x : a) cout << x << \" \";"
    },
    {
      "id": "l7_p2",
      "title": "Sắp xếp mảng giảm dần",
      "difficulty": "Easy",
      "description": "Dùng Bubble Sort sắp xếp mảng giảm dần",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5\n5 3 4 1 2",
          "expectedOutput": "5 4 3 2 1 "
        }
      ],
      "solution": "for(int i=0; i<n-1; i++) for(int j=0; j<n-i-1; j++) if(a[j] < a[j+1]) swap(a[j], a[j+1]); for(int x : a) cout << x << \" \";"
    },
    {
      "id": "l7_p3",
      "title": "Đếm số lần hoán đổi",
      "difficulty": "Medium",
      "description": "Đếm số lần hoán đổi khi dùng Bubble Sort",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5\n5 3 4 1 2",
          "expectedOutput": "8"
        }
      ],
      "solution": "int count = 0; for(int i=0; i<n-1; i++) for(int j=0; j<n-i-1; j++) if(a[j] > a[j+1]) { swap(a[j], a[j+1]); count++; } cout << count;"
    },
    {
      "id": "l7_p4",
      "title": "Sắp xếp nửa đầu tăng, nửa sau giảm",
      "difficulty": "Hard",
      "description": "Sắp xếp nửa đầu mảng tăng dần, nửa sau giảm dần",
      "template": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "6\n5 3 4 1 2 6",
          "expectedOutput": "3 4 5 6 2 1 "
        }
      ],
      "solution": "int mid = n / 2; for(int i=0; i<mid-1; i++) for(int j=0; j<mid-i-1; j++) if(a[j] > a[j+1]) swap(a[j], a[j+1]); for(int i=mid; i<n-1; i++) for(int j=mid; j<n-1-(i-mid); j++) if(a[j] < a[j+1]) swap(a[j], a[j+1]); for(int x : a) cout << x << \" \";"
    },
    {
      "id": "l7_p5",
      "title": "Tìm phần tử lớn thứ k",
      "difficulty": "Medium",
      "description": "Tìm phần tử lớn thứ k trong mảng",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, k; cin >> n >> k;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5 2\n5 3 4 1 2",
          "expectedOutput": "4"
        }
      ],
      "solution": "for(int i=0; i<n-1; i++) for(int j=0; j<n-i-1; j++) if(a[j] < a[j+1]) swap(a[j], a[j+1]); cout << a[k-1];"
    }
  ],
  "l12": [
    {
      id: "l12_p1",
      title: "Duyệt DFS",
      difficulty: "Medium",
      description: "Cho đồ thị vô hướng n đỉnh, m cạnh. Duyệt DFS từ đỉnh 1 và in thứ tự các đỉnh được thăm.",
      template: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3 2\n1 2\n1 3", expectedOutput: "1 2 3 " }
      ]
    },
    {
      id: "l12_p2",
      title: "Thành phần liên thông",
      difficulty: "Medium",
      description: "Đếm số thành phần liên thông của đồ thị.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5 3\n1 2\n3 4\n4 5", expectedOutput: "2" }
      ]
    },
    {
      id: "l12_p3",
      title: "Kiểm tra đường đi",
      difficulty: "Medium",
      description: "Kiểm tra có đường đi từ s đến t không.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "4 2 1 4\n1 2\n2 3", expectedOutput: "NO" }
      ]
    },
    {
      id: "l12_p4",
      title: "Tìm chu trình",
      difficulty: "Hard",
      description: "Kiểm tra đồ thị vô hướng có chu trình không.",
      template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "3 3\n1 2\n2 3\n3 1", expectedOutput: "YES" }
      ]
    },
    {
      id: "l12_p5",
      title: "Đỉnh phát hiện",
      difficulty: "Hard",
      description: "Tìm số lượng đỉnh khớp (articulation points) của đồ thị.",
      template: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [
        { input: "5 5\n1 2\n1 3\n3 2\n3 4\n4 5", expectedOutput: "2" }
      ]
    }
  ],
  "l8": [
    {
      "id": "l8_p1",
      "title": "Sắp xếp mảng tăng dần",
      "difficulty": "Easy",
      "description": "Dùng Selection Sort sắp xếp mảng tăng dần",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5\n5 3 4 1 2",
          "expectedOutput": "1 2 3 4 5 "
        }
      ],
      "solution": "for(int i=0; i<n-1; i++) { int min_idx = i; for(int j=i+1; j<n; j++) if(a[j] < a[min_idx]) min_idx = j; swap(a[i], a[min_idx]); } for(int x : a) cout << x << \" \";"
    },
    {
      "id": "l8_p2",
      "title": "Sắp xếp mảng giảm dần",
      "difficulty": "Easy",
      "description": "Dùng Selection Sort sắp xếp mảng giảm dần",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5\n5 3 4 1 2",
          "expectedOutput": "5 4 3 2 1 "
        }
      ],
      "solution": "for(int i=0; i<n-1; i++) { int max_idx = i; for(int j=i+1; j<n; j++) if(a[j] > a[max_idx]) max_idx = j; swap(a[i], a[max_idx]); } for(int x : a) cout << x << \" \";"
    },
    {
      "id": "l8_p3",
      "title": "In ra mảng sau mỗi bước",
      "difficulty": "Medium",
      "description": "In ra mảng sau mỗi vòng lặp ngoài của Selection Sort",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "4\n4 3 2 1",
          "expectedOutput": "1 3 2 4 \n1 2 3 4 \n1 2 3 4 \n"
        }
      ],
      "solution": "for(int i=0; i<n-1; i++) { int min_idx = i; for(int j=i+1; j<n; j++) if(a[j] < a[min_idx]) min_idx = j; swap(a[i], a[min_idx]); for(int x : a) cout << x << \" \"; cout << endl; }"
    },
    {
      "id": "l8_p4",
      "title": "Sắp xếp chuỗi theo độ dài",
      "difficulty": "Medium",
      "description": "Sắp xếp mảng chuỗi theo độ dài tăng dần",
      "template": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<string> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "4\napple banana kiwi orange",
          "expectedOutput": "kiwi apple banana orange "
        }
      ],
      "solution": "for(int i=0; i<n-1; i++) { int min_idx = i; for(int j=i+1; j<n; j++) if(a[j].length() < a[min_idx].length()) min_idx = j; swap(a[i], a[min_idx]); } for(string x : a) cout << x << \" \";"
    },
    {
      "id": "l8_p5",
      "title": "Tìm phần tử nhỏ thứ k",
      "difficulty": "Medium",
      "description": "Tìm phần tử nhỏ thứ k trong mảng",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, k; cin >> n >> k;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5 2\n5 3 4 1 2",
          "expectedOutput": "2"
        }
      ],
      "solution": "for(int i=0; i<k; i++) { int min_idx = i; for(int j=i+1; j<n; j++) if(a[j] < a[min_idx]) min_idx = j; swap(a[i], a[min_idx]); } cout << a[k-1];"
    }
  ],
  "l10": [
    {
      "id": "l10_p1",
      "title": "Tính tổng đoạn [L, R]",
      "difficulty": "Easy",
      "description": "Tính tổng đoạn [L, R] (1-based index) nhiều lần",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, q; cin >> n >> q;\n    vector<int> a(n + 1), p(n + 1, 0);\n    for(int i=1; i<=n; i++) { cin >> a[i]; p[i] = p[i-1] + a[i]; }\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5 2\n1 2 3 4 5\n1 3\n2 5",
          "expectedOutput": "6\n14\n"
        }
      ],
      "solution": "while(q--) { int l, r; cin >> l >> r; cout << p[r] - p[l-1] << endl; }"
    },
    {
      "id": "l10_p2",
      "title": "Đếm số lượng số 0",
      "difficulty": "Medium",
      "description": "Đếm số lượng số 0 trong đoạn [L, R]",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, q; cin >> n >> q;\n    vector<int> a(n + 1), p(n + 1, 0);\n    for(int i=1; i<=n; i++) { cin >> a[i]; p[i] = p[i-1] + (a[i] == 0 ? 1 : 0); }\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5 2\n1 0 3 0 5\n1 3\n2 5",
          "expectedOutput": "1\n2\n"
        }
      ],
      "solution": "while(q--) { int l, r; cin >> l >> r; cout << p[r] - p[l-1] << endl; }"
    },
    {
      "id": "l10_p3",
      "title": "Tìm đoạn con có tổng lớn nhất",
      "difficulty": "Hard",
      "description": "Tìm đoạn con liên tiếp có tổng lớn nhất",
      "template": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5\n-2 1 -3 4 -1",
          "expectedOutput": "4"
        }
      ],
      "solution": "int max_so_far = a[0], curr_max = a[0]; for(int i=1; i<n; i++) { curr_max = max(a[i], curr_max + a[i]); max_so_far = max(max_so_far, curr_max); } cout << max_so_far;"
    },
    {
      "id": "l10_p4",
      "title": "Kiểm tra mảng có tổng bằng 0",
      "difficulty": "Medium",
      "description": "Kiểm tra xem có đoạn con nào có tổng bằng 0 không",
      "template": "#include <iostream>\n#include <vector>\n#include <unordered_set>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5\n4 2 -3 1 6",
          "expectedOutput": "YES"
        }
      ],
      "solution": "unordered_set<int> s; int sum = 0; for(int i=0; i<n; i++) { sum += a[i]; if(sum == 0 || s.find(sum) != s.end()) { cout << \"YES\"; return 0; } s.insert(sum); } cout << \"NO\";"
    },
    {
      "id": "l10_p5",
      "title": "Cập nhật điểm và truy vấn",
      "difficulty": "Hard",
      "description": "Cập nhật giá trị tại 1 điểm và tính tổng đoạn [L, R]",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, q; cin >> n >> q;\n    vector<int> a(n + 1);\n    for(int i=1; i<=n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5 2\n1 2 3 4 5\n1 1 3\n2 1 5\n",
          "expectedOutput": "6\n17\n"
        }
      ],
      "solution": "while(q--) { int type; cin >> type; if(type == 1) { int l, r; cin >> l >> r; int sum = 0; for(int i=l; i<=r; i++) sum += a[i]; cout << sum << endl; } else { int idx, val; cin >> idx >> val; a[idx] = val; } }"
    }
  ],
  "l11": [
    {
      "id": "l11_p1",
      "title": "Đếm số lần xuất hiện",
      "difficulty": "Easy",
      "description": "Đếm số lần xuất hiện của các phần tử trong mảng",
      "template": "#include <iostream>\n#include <vector>\n#include <map>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5\n1 2 2 1 3",
          "expectedOutput": "1: 2\n2: 2\n3: 1\n"
        }
      ],
      "solution": "map<int, int> count; for(int x : a) count[x]++; for(auto p : count) cout << p.first << \": \" << p.second << endl;"
    },
    {
      "id": "l11_p2",
      "title": "Tìm phần tử xuất hiện nhiều nhất",
      "difficulty": "Medium",
      "description": "Tìm phần tử xuất hiện nhiều nhất trong mảng",
      "template": "#include <iostream>\n#include <vector>\n#include <map>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5\n1 2 2 1 2",
          "expectedOutput": "2"
        }
      ],
      "solution": "map<int, int> count; int max_count = 0, res = -1; for(int x : a) { count[x]++; if(count[x] > max_count) { max_count = count[x]; res = x; } } cout << res;"
    },
    {
      "id": "l11_p3",
      "title": "Kiểm tra mảng có phần tử trùng lặp",
      "difficulty": "Easy",
      "description": "Kiểm tra xem mảng có phần tử nào xuất hiện nhiều hơn 1 lần không",
      "template": "#include <iostream>\n#include <vector>\n#include <unordered_set>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5\n1 2 3 4 1",
          "expectedOutput": "YES"
        }
      ],
      "solution": "unordered_set<int> s; for(int x : a) { if(s.find(x) != s.end()) { cout << \"YES\"; return 0; } s.insert(x); } cout << \"NO\";"
    },
    {
      "id": "l11_p4",
      "title": "Tìm phần tử xuất hiện đúng 1 lần",
      "difficulty": "Medium",
      "description": "Tìm phần tử duy nhất xuất hiện đúng 1 lần trong mảng (các phần tử khác xuất hiện 2 lần)",
      "template": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "5\n2 1 4 1 2",
          "expectedOutput": "4"
        }
      ],
      "solution": "int res = 0; for(int x : a) res ^= x; cout << res;"
    },
    {
      "id": "l11_p5",
      "title": "Sắp xếp theo tần suất",
      "difficulty": "Hard",
      "description": "Sắp xếp mảng theo tần suất xuất hiện giảm dần",
      "template": "#include <iostream>\n#include <vector>\n#include <map>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Viết code tại đây\n    return 0;\n}",
      "testCases": [
        {
          "input": "6\n4 6 2 2 6 4",
          "expectedOutput": "4 4 6 6 2 2 "
        }
      ],
      "solution": "map<int, int> count; for(int x : a) count[x]++; sort(a.begin(), a.end(), [&](int x, int y) { if(count[x] != count[y]) return count[x] > count[y]; return x < y; }); for(int x : a) cout << x << \" \";"
    }
  ],
  "l13": [
    {
      id: "l13_p1",
      title: "Duyệt BFS",
      difficulty: "Medium",
      description: "Duyệt BFS từ đỉnh 1 của đồ thị vô hướng.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "3 2\n1 2\n1 3", expectedOutput: "1 2 3 " }]
    },
    {
      id: "l13_p2",
      title: "Khoảng cách ngắn nhất",
      difficulty: "Medium",
      description: "Tìm khoảng cách ngắn nhất (số cạnh) từ đỉnh s đến t.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "4 3 1 4\n1 2\n2 3\n3 4", expectedOutput: "3" }]
    },
    {
      id: "l13_p3",
      title: "BFS trên lưới",
      difficulty: "Medium",
      description: "Tìm số bước ngắn nhất từ (0,0) đến (x,y) trên lưới ô vuông.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "3 3 2 2", expectedOutput: "4" }]
    },
    {
      id: "l13_p4",
      title: "Kiểm tra đồ thị hai phía",
      difficulty: "Hard",
      description: "Dùng BFS để kiểm tra đồ thị có phải Bipartite không.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "3 3\n1 2\n2 3\n3 1", expectedOutput: "NO" }]
    },
    {
      id: "l13_p5",
      title: "Đường đi trong mê cung",
      difficulty: "Hard",
      description: "Tìm đường đi ngắn nhất trong mê cung có vật cản.",
      template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}",
      testCases: [{ input: "3 3\n0 0 0\n1 1 0\n0 0 0", expectedOutput: "4" }]
    }
  ]
};

const generatePractices = (lessonId: string, title: string): Practice[] => {
  if (ALL_PRACTICES[lessonId]) return ALL_PRACTICES[lessonId];
  
  const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard'];
  return difficulties.map((diff, i) => ({
    id: `${lessonId}_p${i + 1}`,
    title: `${title} - Thử thách ${i + 1}`,
    difficulty: diff,
    description: `Thử thách ${diff} về ${title}. Hãy áp dụng kiến thức đã học để giải quyết bài toán này.`,
    template: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    return 0;\n}",
    testCases: [
      { input: "1", expectedOutput: "1" }
    ],
    solution: "// Giải pháp mẫu\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    cout << n;\n    return 0;\n}",
    hint: "Hãy đọc kỹ đề bài và áp dụng các kiến thức đã học."
  }));
};

const generateQuizzes = (lessonId: string, title: string): Quiz[] => {
  const genericQuizzes: Record<string, Quiz[]> = {
    "l1": [
      { id: "l1_q1", question: "Biến (Variable) trong C++ có thể được ví như gì?", options: ["Hộp đựng đồ lưu trữ thông tin", "Động cơ của máy tính", "Màn hình hiển thị", "Bàn phím"], answerIndex: 0, difficulty: "Easy", explanation: "Theo lý thuyết, biến giống như những chiếc hộp đựng đồ trong nhà để lưu trữ thông tin." },
      { id: "l1_q2", question: "Kiểu dữ liệu nào sau đây dùng để lưu trữ số nguyên?", options: ["double", "char", "int", "string"], answerIndex: 2, difficulty: "Easy" },
      { id: "l1_q3", question: "Kiểu dữ liệu 'double' dùng để lưu trữ loại giá trị nào?", options: ["Ký tự", "Số thực có dấu phẩy", "Số nguyên", "Văn bản"], answerIndex: 1, difficulty: "Easy" },
      { id: "l1_q4", question: "Phép toán '%' trong C++ có tác dụng gì?", options: ["Chia lấy phần nguyên", "Nhân hai số", "Chia lấy phần dư", "Tính phần trăm"], answerIndex: 2, difficulty: "Medium" },
      { id: "l1_q5", question: "Để nhận dữ liệu nhập vào từ bàn phím, C++ sử dụng lệnh nào?", options: ["cout", "cin", "input", "read"], answerIndex: 1, difficulty: "Easy" },
      { id: "l1_q6", question: "Lệnh 'cout' đi kèm với ký hiệu nào để hiển thị thông tin ra màn hình?", options: [">>", "<<", "==", "->"], answerIndex: 1, difficulty: "Easy" },
      { id: "l1_q7", question: "Cú pháp khai báo biến nào sau đây là đúng theo lý thuyết?", options: ["int soLuong = 10;", "soLuong int = 10;", "10 = int soLuong;", "int = soLuong 10;"], answerIndex: 0, difficulty: "Medium" },
      { id: "l1_q8", question: "Kiểu dữ liệu 'char' dùng để lưu trữ gì?", options: ["Một đoạn văn bản", "Duy nhất một ký tự", "Số nguyên lớn", "Số thực"], answerIndex: 1, difficulty: "Easy" },
      { id: "l1_q9", question: "Lệnh 'cin' đi kèm với ký hiệu nào để hướng dữ liệu vào biến?", options: ["<<", ">>", "==", "<-"], answerIndex: 1, difficulty: "Easy" },
      { id: "l1_q10", question: "Phép toán nào hữu ích để kiểm tra tính chẵn lẻ hoặc chia nhóm?", options: ["Cộng (+)", "Trừ (-)", "Chia lấy phần dư (%)", "Chia lấy phần nguyên (/)"], answerIndex: 2, difficulty: "Medium" }
    ],
    "l2": [
      { id: "l2_q1", question: "Cấu trúc If-Else dùng để làm gì?", options: ["Lặp lại một đoạn code", "Kiểm tra một điều kiện", "Khai báo biến", "In dữ liệu ra màn hình"], answerIndex: 1, difficulty: "Easy", explanation: "If-Else dùng để kiểm tra điều kiện và rẽ nhánh chương trình." },
      { id: "l2_q2", question: "Nếu điều kiện trong 'if' là đúng, điều gì sẽ xảy ra?", options: ["Khối lệnh trong 'else' được thực thi", "Khối lệnh trong 'if' được thực thi", "Chương trình dừng lại", "Báo lỗi"], answerIndex: 1, difficulty: "Easy" },
      { id: "l2_q3", question: "Khối lệnh trong 'else' sẽ được thực thi khi nào?", options: ["Khi điều kiện 'if' đúng", "Khi điều kiện 'if' sai", "Luôn luôn thực thi", "Không bao giờ thực thi"], answerIndex: 1, difficulty: "Easy" },
      { id: "l2_q4", question: "If-Else giống với ví dụ thực tế nào trong bài học?", options: ["Xây một bức tường", "Xe tự hành quyết định rẽ trái hay phải dựa trên biển báo", "Bơm bánh xe đạp", "Tìm sách trong thư viện"], answerIndex: 1, difficulty: "Easy" },
      { id: "l2_q5", question: "Trong ví dụ 'if (age >= 18)', điều kiện kiểm tra là gì?", options: ["age nhỏ hơn 18", "age lớn hơn hoặc bằng 18", "age bằng 18", "age khác 18"], answerIndex: 1, difficulty: "Medium" },
      { id: "l2_q6", question: "Cấu trúc If-Else giúp máy tính làm gì?", options: ["Lưu trữ dữ liệu", "Thực hiện các phép toán cộng trừ", "Đưa ra quyết định dựa trên điều kiện", "Lặp lại công việc"], answerIndex: 2, difficulty: "Medium" },
      { id: "l2_q7", question: "Phần 'else' trong cấu trúc If-Else có bắt buộc phải có không?", options: ["Có, luôn luôn phải có", "Không, có thể chỉ dùng 'if' (nếu có)", "Chỉ bắt buộc khi dùng số nguyên", "Chỉ bắt buộc khi dùng chuỗi"], answerIndex: 1, difficulty: "Medium" },
      { id: "l2_q8", question: "Nếu 'age = 15' trong ví dụ bài học, chương trình sẽ in ra gì?", options: ["Ban da truong thanh", "Ban con nho", "Lỗi", "Không in ra gì"], answerIndex: 1, difficulty: "Medium" },
      { id: "l2_q9", question: "Nếu 'age = 20' trong ví dụ bài học, chương trình sẽ in ra gì?", options: ["Ban da truong thanh", "Ban con nho", "Lỗi", "Không in ra gì"], answerIndex: 0, difficulty: "Medium" },
      { id: "l2_q10", question: "Điều khiển luồng chương trình bằng If-Else giống như việc gì?", options: ["Lập bản đồ chỉ đường", "Nấu một món ăn", "Giải phương trình", "Vẽ một bức tranh"], answerIndex: 0, difficulty: "Easy" }
    ],
    "l2_switch": [
      { id: "l2_s_q1", question: "Switch-Case được tối ưu hóa cho việc gì?", options: ["So sánh lớn hơn/nhỏ hơn", "So sánh bằng (==) với nhiều giá trị cụ thể", "Lặp lại code", "Khai báo biến"], answerIndex: 1, difficulty: "Easy" },
      { id: "l2_s_q2", question: "Switch-Case thường nhận biến có kiểu dữ liệu nào?", options: ["Số thực (double)", "Số nguyên (int) hoặc ký tự (char)", "Chuỗi (string)", "Mảng (array)"], answerIndex: 1, difficulty: "Medium" },
      { id: "l2_s_q3", question: "Khi tìm thấy case khớp, Switch-Case sẽ làm gì?", options: ["Dừng chương trình", "Thực thi code ở đó cho đến khi gặp lệnh 'break'", "Bỏ qua case đó", "Chạy lại từ đầu"], answerIndex: 1, difficulty: "Medium" },
      { id: "l2_s_q4", question: "Phần nào sẽ chạy nếu không có case nào khớp?", options: ["break", "continue", "default", "else"], answerIndex: 2, difficulty: "Easy" },
      { id: "l2_s_q5", question: "Switch-Case giống với ví dụ thực tế nào trong bài học?", options: ["Lái xe tự hành", "Gọi món từ menu quán cà phê", "Xây tường gạch", "Bơm bánh xe"], answerIndex: 1, difficulty: "Easy" },
      { id: "l2_s_q6", question: "Lệnh nào dùng để thoát khỏi một 'case' trong Switch-Case?", options: ["stop", "exit", "break", "return"], answerIndex: 2, difficulty: "Easy" },
      { id: "l2_s_q7", question: "Trong ví dụ bài học, nếu choice = 1, chương trình in ra gì?", options: ["Ca phe", "Tra", "Nuoc loc", "Lỗi"], answerIndex: 0, difficulty: "Medium" },
      { id: "l2_s_q8", question: "Trong ví dụ bài học, nếu choice = 3, chương trình in ra gì?", options: ["Ca phe", "Tra", "Nuoc loc", "Lỗi"], answerIndex: 2, difficulty: "Medium" },
      { id: "l2_s_q9", question: "Lợi ích của Switch-Case so với If-Else là gì theo lý thuyết?", options: ["Nhảy thẳng đến lựa chọn đúng thay vì đi hỏi từng cái một", "Chạy được mọi loại điều kiện", "Không cần khai báo biến", "Tiết kiệm bộ nhớ RAM"], answerIndex: 0, difficulty: "Medium" },
      { id: "l2_s_q10", question: "Từ khóa nào bắt đầu một trường hợp so sánh trong Switch?", options: ["if", "case", "match", "when"], answerIndex: 1, difficulty: "Easy" }
    ],
    "loop_1": [
      { id: "loop_1_q1", question: "Vòng lặp For dùng để làm gì?", options: ["Kiểm tra điều kiện", "Lặp lại một đoạn code với số lần biết trước", "Lặp lại khi chưa biết số lần", "Khai báo nhiều biến"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_1_q2", question: "Cú pháp của vòng lặp For gồm mấy phần chính?", options: ["1 phần", "2 phần", "3 phần", "4 phần"], answerIndex: 2, difficulty: "Easy" },
      { id: "loop_1_q3", question: "Phần 'Khởi tạo' trong vòng lặp For (ví dụ: int i = 0) có tác dụng gì?", options: ["Tăng giá trị biến", "Kiểm tra điều kiện dừng", "Tạo biến đếm ban đầu", "In kết quả"], answerIndex: 2, difficulty: "Medium" },
      { id: "loop_1_q4", question: "Phần 'Điều kiện chạy' (ví dụ: i < 100) quyết định điều gì?", options: ["Khi nào vòng lặp tiếp tục chạy", "Biến đếm tăng bao nhiêu", "Khởi tạo biến", "Thoát chương trình"], answerIndex: 0, difficulty: "Medium" },
      { id: "loop_1_q5", question: "Phần 'Bước nhảy' (ví dụ: i++) thực hiện khi nào?", options: ["Trước khi lặp", "Sau mỗi lần lặp", "Chỉ ở lần lặp cuối", "Không bao giờ"], answerIndex: 1, difficulty: "Medium" },
      { id: "loop_1_q6", question: "Vòng lặp For giống với ví dụ thực tế nào trong bài học?", options: ["Bơm bánh xe", "Chép phạt 100 lần", "Gọi món cà phê", "Xây tường gạch"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_1_q7", question: "Trong ví dụ 'for (int i = 0; i < 5; i++)', vòng lặp sẽ chạy bao nhiêu lần?", options: ["4 lần", "5 lần", "6 lần", "Vô tận"], answerIndex: 1, difficulty: "Medium" },
      { id: "loop_1_q8", question: "Toán tử 'i++' trong phần bước nhảy có nghĩa là gì?", options: ["Giảm i đi 1", "Tăng i lên 2", "Tăng i lên 1", "Giữ nguyên i"], answerIndex: 2, difficulty: "Easy" },
      { id: "loop_1_q9", question: "Nếu bạn muốn lặp lại một việc 100 lần, bạn nên dùng vòng lặp nào?", options: ["If-Else", "Switch-Case", "For", "Không dùng vòng lặp"], answerIndex: 2, difficulty: "Easy" },
      { id: "loop_1_q10", question: "Các phần trong cú pháp For được ngăn cách bởi dấu gì?", options: ["Dấu phẩy (,)", "Dấu chấm phẩy (;)", "Dấu hai chấm (:)", "Dấu chấm (.)"], answerIndex: 1, difficulty: "Medium" }
    ],
    "loop_2": [
      { id: "loop_2_q1", question: "Vòng lặp While dùng để làm gì?", options: ["Lặp khi biết trước số lần", "Lặp khi CHƯA BIẾT TRƯỚC số lần lặp, chỉ biết ĐIỀU KIỆN DỪNG", "Rẽ nhánh chương trình", "Khai báo hàm"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_2_q2", question: "Vòng lặp While kiểm tra điều kiện vào lúc nào?", options: ["Sau khi chạy code", "Trước khi chạy code bên trong", "Chỉ kiểm tra 1 lần", "Không kiểm tra"], answerIndex: 1, difficulty: "Medium" },
      { id: "loop_2_q3", question: "Nếu điều kiện của While là đúng (true), nó sẽ làm gì?", options: ["Dừng vòng lặp", "Chạy code bên trong", "Báo lỗi", "Thoát chương trình"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_2_q4", question: "Sau khi chạy xong code bên trong, While sẽ làm gì tiếp theo?", options: ["Dừng lại", "Chạy tiếp lệnh bên dưới vòng lặp", "Quay lên kiểm tra điều kiện lại", "Tăng biến đếm tự động"], answerIndex: 2, difficulty: "Medium" },
      { id: "loop_2_q5", question: "Vòng lặp While giống với ví dụ thực tế nào trong bài học?", options: ["Chép phạt 100 lần", "Bơm bánh xe TRONG KHI bánh xe còn mềm", "Xây tường gạch", "Tìm sách"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_2_q6", question: "Trong ví dụ 'while (i < 5)', điều kiện để vòng lặp chạy là gì?", options: ["i lớn hơn 5", "i bằng 5", "i nhỏ hơn 5", "i khác 5"], answerIndex: 2, difficulty: "Medium" },
      { id: "loop_2_q7", question: "Điều kiện dừng của vòng lặp While được đặt ở đâu?", options: ["Trong dấu ngoặc tròn () sau chữ while", "Trong dấu ngoặc nhọn {}", "Cuối vòng lặp", "Không cần đặt"], answerIndex: 0, difficulty: "Easy" },
      { id: "loop_2_q8", question: "Nếu điều kiện của While ngay từ đầu đã sai (false), điều gì xảy ra?", options: ["Vòng lặp chạy 1 lần", "Vòng lặp chạy vô tận", "Code bên trong không được chạy lần nào", "Báo lỗi"], answerIndex: 2, difficulty: "Medium" },
      { id: "loop_2_q9", question: "Sự khác biệt chính giữa For và While theo lý thuyết là gì?", options: ["For chạy nhanh hơn", "For dùng khi biết trước số lần lặp, While dùng khi chưa biết", "While không cần điều kiện", "For không lặp được"], answerIndex: 1, difficulty: "Medium" },
      { id: "loop_2_q10", question: "Trong ví dụ bài học, lệnh nào giúp thay đổi điều kiện để vòng lặp While có thể dừng?", options: ["int i = 0;", "while (i < 5)", "cout << i;", "i++;"], answerIndex: 3, difficulty: "Hard" }
    ],
    "loop_3": [
      { id: "loop_3_q1", question: "Vòng lặp lồng nhau (Nested Loops) là gì?", options: ["Hai vòng lặp chạy nối tiếp nhau", "Việc đặt một vòng lặp bên trong một vòng lặp khác", "Vòng lặp không có điểm dừng", "Vòng lặp For và While kết hợp"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_3_q2", question: "Với mỗi một lượt chạy của vòng lặp ngoài, vòng lặp trong sẽ chạy như thế nào?", options: ["Chạy 1 lượt", "Chạy trọn vẹn toàn bộ các lượt của nó", "Không chạy", "Chạy ngẫu nhiên"], answerIndex: 1, difficulty: "Medium" },
      { id: "loop_3_q3", question: "Vòng lặp lồng nhau thường được dùng để xử lý loại dữ liệu nào?", options: ["Dữ liệu 1 chiều", "Dữ liệu 2 chiều (bảng cửu chương, ma trận)", "Dữ liệu âm thanh", "Dữ liệu văn bản đơn giản"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_3_q4", question: "Vòng lặp lồng nhau giống với ví dụ thực tế nào trong bài học?", options: ["Bơm bánh xe", "Chép phạt", "Xây một bức tường gạch (từng hàng, từng viên)", "Tìm sách"], answerIndex: 2, difficulty: "Easy" },
      { id: "loop_3_q5", question: "Trong ví dụ xây tường, vòng lặp ngoài đại diện cho việc gì?", options: ["Đặt từng viên gạch", "Xếp từng hàng gạch", "Trộn xi măng", "Đo chiều cao"], answerIndex: 1, difficulty: "Medium" },
      { id: "loop_3_q6", question: "Trong ví dụ xây tường, vòng lặp trong đại diện cho việc gì?", options: ["Xếp từng hàng gạch", "Đặt từng viên gạch cạnh nhau trong một hàng", "Sơn tường", "Đập tường"], answerIndex: 1, difficulty: "Medium" },
      { id: "loop_3_q7", question: "Nếu vòng lặp ngoài chạy 3 lượt, vòng lặp trong chạy 5 lượt mỗi khi được gọi. Tổng số lần lệnh bên trong cùng chạy là?", options: ["8", "15", "3", "5"], answerIndex: 1, difficulty: "Hard" },
      { id: "loop_3_q8", question: "Có thể dùng vòng lặp lồng nhau để in các hình vẽ bằng dấu sao (*) không?", options: ["Có", "Không", "Chỉ in được hình vuông", "Chỉ in được hình tròn"], answerIndex: 0, difficulty: "Easy" },
      { id: "loop_3_q9", question: "Khi vòng lặp trong chạy xong toàn bộ các lượt của nó, điều gì xảy ra tiếp theo?", options: ["Chương trình kết thúc", "Vòng lặp ngoài chuyển sang lượt tiếp theo", "Báo lỗi", "Vòng lặp trong chạy lại từ đầu ngay lập tức"], answerIndex: 1, difficulty: "Medium" },
      { id: "loop_3_q10", question: "Vòng lặp lồng nhau có thể lồng tối đa bao nhiêu cấp?", options: ["Chỉ 2 cấp", "Chỉ 3 cấp", "Nhiều cấp (tùy ý, nhưng nên hạn chế để code dễ đọc)", "Không giới hạn và không ảnh hưởng hiệu suất"], answerIndex: 2, difficulty: "Medium" }
    ],
    "loop_4": [
      { id: "loop_4_q1", question: "Lệnh 'break' dùng để làm gì?", options: ["Lập tức phá vỡ và THOÁT KHỎI vòng lặp hiện tại", "Bỏ qua lượt lặp hiện tại", "Dừng toàn bộ chương trình", "Tạm dừng chương trình"], answerIndex: 0, difficulty: "Easy" },
      { id: "loop_4_q2", question: "Lệnh 'continue' dùng để làm gì?", options: ["Thoát khỏi vòng lặp", "BỎ QUA các câu lệnh bên dưới nó và nhảy sang LƯỢT LẶP TIẾP THEO", "Chạy lại vòng lặp từ đầu", "Xóa dữ liệu"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_4_q3", question: "Lệnh 'break' giống với hành động nào trong thực tế (theo bài học)?", options: ["Kiểm tra từng quả táo", "Tìm thấy cuốn sách và lập tức đi về", "Xây tường", "Bơm bánh xe"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_4_q4", question: "Lệnh 'continue' giống với hành động nào trong thực tế (theo bài học)?", options: ["Tìm thấy sách và đi về", "Thấy quả táo hỏng thì vứt đi và chuyển ngay sang quả tiếp theo", "Chép phạt 100 lần", "Gọi món cà phê"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_4_q5", question: "Khi gặp lệnh 'break', vòng lặp có tiếp tục kiểm tra điều kiện lặp nữa không?", options: ["Có", "Không, thoát bất kể điều kiện còn đúng hay không", "Chỉ kiểm tra nếu là vòng lặp For", "Chỉ kiểm tra nếu là vòng lặp While"], answerIndex: 1, difficulty: "Medium" },
      { id: "loop_4_q6", question: "Khi gặp lệnh 'continue', các câu lệnh nằm BÊN DƯỚI nó trong cùng lượt lặp đó sẽ ra sao?", options: ["Vẫn được thực thi", "Bị bỏ qua", "Gây ra lỗi", "Được lưu lại chạy sau"], answerIndex: 1, difficulty: "Medium" },
      { id: "loop_4_q7", question: "Lệnh nào giúp bạn dừng hẳn việc tìm kiếm khi đã tìm thấy thứ mình cần?", options: ["continue", "break", "return", "stop"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_4_q8", question: "Lệnh nào giúp bạn 'nhảy cóc' qua các trường hợp không mong muốn để tiếp tục vòng lặp?", options: ["break", "continue", "skip", "next"], answerIndex: 1, difficulty: "Easy" },
      { id: "loop_4_q9", question: "Cả 'break' và 'continue' đều làm thay đổi luồng hoạt động bình thường của vòng lặp. Đúng hay sai?", options: ["Đúng", "Sai", "Chỉ break mới làm thay đổi", "Chỉ continue mới làm thay đổi"], answerIndex: 0, difficulty: "Medium" },
      { id: "loop_4_q10", question: "Lệnh 'break' có thể dùng trong cấu trúc nào khác ngoài vòng lặp?", options: ["If-Else", "Switch-Case", "Khai báo biến", "Hàm"], answerIndex: 1, difficulty: "Hard" }
    ],
    "l17": [

      {
        "id": "l17_q1",
        "question": "Tìm kiếm nhị phân (Binary Search) hoạt động dựa trên nguyên lý nào?",
        "options": [
          "Vết dầu loang",
          "Chia để trị",
          "Thử và sai",
          "Quay lui"
        ],
        "answerIndex": 1,
        "difficulty": "Easy"
      },
      {
        "id": "l17_q2",
        "question": "Điều kiện BẮT BUỘC đối với danh sách dữ liệu trước khi áp dụng Tìm kiếm nhị phân là gì?",
        "options": [
          "Danh sách phải chứa số chẵn",
          "Danh sách phải có độ dài là lũy thừa của 2",
          "Danh sách phải được sắp xếp theo thứ tự",
          "Danh sách không được có số âm"
        ],
        "answerIndex": 2,
        "difficulty": "Easy"
      },
      {
        "id": "l17_q3",
        "question": "Tại mỗi bước, Tìm kiếm nhị phân so sánh giá trị cần tìm với phần tử ở vị trí nào?",
        "options": [
          "Phần tử đầu tiên",
          "Phần tử cuối cùng",
          "Phần tử nằm ở chính giữa phạm vi tìm kiếm",
          "Phần tử ngẫu nhiên"
        ],
        "answerIndex": 2,
        "difficulty": "Easy"
      },
      {
        "id": "l17_q4",
        "question": "Nhờ việc chia đôi liên tục, tốc độ tìm kiếm của Binary Search tăng lên theo hàm gì?",
        "options": [
          "Hàm tuyến tính (O(N))",
          "Hàm bậc hai (O(N^2))",
          "Hàm logarit (O(log N))",
          "Hàm mũ (O(2^N))"
        ],
        "answerIndex": 2,
        "difficulty": "Medium"
      },
      {
        "id": "l17_q5",
        "question": "Nếu giá trị tại vị trí 'mid' NHỎ HƠN mục tiêu cần tìm (trong mảng tăng dần), ta sẽ làm gì tiếp theo?",
        "options": [
          "Dời giới hạn 'left' đến vị trí 'mid + 1'",
          "Dời giới hạn 'right' đến vị trí 'mid - 1'",
          "Dừng thuật toán",
          "Tìm lại từ đầu"
        ],
        "answerIndex": 0,
        "difficulty": "Medium"
      },
      {
        "id": "l17_q6",
        "question": "Nếu giá trị tại vị trí 'mid' LỚN HƠN mục tiêu cần tìm (trong mảng tăng dần), ta sẽ làm gì tiếp theo?",
        "options": [
          "Dời giới hạn 'left' đến vị trí 'mid + 1'",
          "Dời giới hạn 'right' đến vị trí 'mid - 1'",
          "Tăng 'mid' lên 1",
          "Giảm 'mid' đi 1"
        ],
        "answerIndex": 1,
        "difficulty": "Medium"
      },
      {
        "id": "l17_q7",
        "question": "Quá trình tìm kiếm nhị phân kết thúc THẤT BẠI (không tìm thấy) khi nào?",
        "options": [
          "Khi 'left' bằng 'right'",
          "Khi 'left' vượt qua 'right' (left > right)",
          "Khi 'mid' bằng 0",
          "Khi duyệt hết mảng"
        ],
        "answerIndex": 1,
        "difficulty": "Medium"
      },
      {
        "id": "l17_q8",
        "question": "Tìm kiếm nhị phân giống với ví dụ thực tế nào trong bài học?",
        "options": [
          "Tìm một từ trong từ điển bằng cách lật từng trang",
          "Tìm một từ trong từ điển bằng cách mở ra giữa cuốn sách và thu hẹp phạm vi",
          "Tìm đồ thất lạc trong phòng",
          "Đếm số lượng học sinh trong lớp"
        ],
        "answerIndex": 1,
        "difficulty": "Easy"
      },
      {
        "id": "l17_q9",
        "question": "Ưu điểm lớn nhất của Tìm kiếm nhị phân so với tìm kiếm tuần tự (Linear Search) là gì?",
        "options": [
          "Code ngắn hơn",
          "Không cần mảng phải sắp xếp",
          "Loại bỏ ngay lập tức một nửa số lượng phần tử không phù hợp sau mỗi bước",
          "Dễ hiểu hơn"
        ],
        "answerIndex": 2,
        "difficulty": "Easy"
      },
      {
        "id": "l17_q10",
        "question": "Trong code C++, công thức tính vị trí 'mid' an toàn để tránh lỗi tràn số (Overflow) khi mảng rất lớn là gì?",
        "options": [
          "mid = (left + right) / 2",
          "mid = left + right / 2",
          "mid = left + (right - left) / 2",
          "mid = right - left / 2"
        ],
        "answerIndex": 2,
        "difficulty": "Hard"
      }
      ],
    "l3": [
  
          {
            "id": "l3_q1",
            "question": "Đệ quy trong lập trình là gì?",
            "options": [
              "Một vòng lặp vô hạn",
              "Một hàm tự gọi lại chính nó",
              "Một kiểu dữ liệu mới",
              "Một lỗi cú pháp"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l3_q2",
            "question": "Hai thành phần sống còn của một hàm đệ quy là gì?",
            "options": [
              "Biến cục bộ và biến toàn cục",
              "Vòng lặp For và While",
              "Trường hợp cơ sở và Bước đệ quy",
              "Đầu vào và đầu ra"
            ],
            "answerIndex": 2,
            "difficulty": "Easy"
          },
          {
            "id": "l3_q3",
            "question": "Trường hợp cơ sở (Base Case) có vai trò gì trong hàm đệ quy?",
            "options": [
              "Làm cho hàm chạy nhanh hơn",
              "Là điểm dừng của đệ quy",
              "Khởi tạo biến",
              "In kết quả ra màn hình"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l3_q4",
            "question": "Nếu hàm đệ quy không có điểm dừng, điều gì sẽ xảy ra?",
            "options": [
              "Chương trình chạy bình thường",
              "Hàm trả về 0",
              "Lỗi Stack Overflow do cạn kiệt bộ nhớ",
              "Máy tính tự khởi động lại"
            ],
            "answerIndex": 2,
            "difficulty": "Medium"
          },
          {
            "id": "l3_q5",
            "question": "Bước đệ quy (Recursive Step) thực hiện công việc gì?",
            "options": [
              "Dừng chương trình",
              "Tự gọi lại chính mình với dữ liệu đầu vào nhỏ hơn",
              "Xóa dữ liệu",
              "Khai báo biến mới"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l3_q6",
            "question": "Ý tưởng cốt lõi của đệ quy được ví như chiến thuật nào?",
            "options": [
              "Đánh nhanh thắng nhanh",
              "Chia để trị",
              "Phòng ngự phản công",
              "Lấy thịt đè người"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l3_q7",
            "question": "Đệ quy thường được sử dụng hiệu quả trong các trường hợp nào?",
            "options": [
              "Tính tổng 2 số",
              "In ra chữ Hello",
              "Duyệt cây, đồ thị, thuật toán sắp xếp nâng cao",
              "Khai báo mảng"
            ],
            "answerIndex": 2,
            "difficulty": "Medium"
          },
          {
            "id": "l3_q8",
            "question": "Một trong những lỗi phổ biến nhất khi mới học đệ quy là gì?",
            "options": [
              "Quên viết điều kiện dừng",
              "Dùng sai tên hàm",
              "Thiếu dấu chấm phẩy",
              "Khai báo sai kiểu dữ liệu"
            ],
            "answerIndex": 0,
            "difficulty": "Easy"
          },
          {
            "id": "l3_q9",
            "question": "So với vòng lặp thông thường, đệ quy thường có ưu điểm gì về mặt mã nguồn?",
            "options": [
              "Chạy nhanh hơn rất nhiều",
              "Tốn ít bộ nhớ hơn",
              "Ngắn gọn, thanh lịch và dễ đọc hơn",
              "Không bao giờ bị lỗi"
            ],
            "answerIndex": 2,
            "difficulty": "Medium"
          },
          {
            "id": "l3_q10",
            "question": "Tại sao cần tối ưu hóa đệ quy (ví dụ: dùng Memoization) trong một số bài toán như Fibonacci?",
            "options": [
              "Để code ngắn hơn",
              "Để tránh tính toán trùng lặp khiến thời gian chạy tăng theo cấp số mũ",
              "Để đổi tên biến",
              "Để dùng được vòng lặp"
            ],
            "answerIndex": 1,
            "difficulty": "Hard"
          }
            ],
    "l4": [
  
          {
            "id": "l4_q1",
            "question": "Ngăn xếp (Stack) hoạt động theo nguyên tắc nào?",
            "options": [
              "FIFO (First In, First Out)",
              "LIFO (Last In, First Out)",
              "Ngẫu nhiên",
              "Ưu tiên giá trị lớn nhất"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l4_q2",
            "question": "Nguyên tắc LIFO có nghĩa là gì?",
            "options": [
              "Vào trước, ra trước",
              "Vào sau, ra trước",
              "Vào cùng lúc, ra cùng lúc",
              "Không có thứ tự"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l4_q3",
            "question": "Trong thư viện <stack> của C++, hàm nào dùng để thêm một phần tử vào đỉnh ngăn xếp?",
            "options": [
              "add()",
              "insert()",
              "push()",
              "append()"
            ],
            "answerIndex": 2,
            "difficulty": "Easy"
          },
          {
            "id": "l4_q4",
            "question": "Hàm nào dùng để loại bỏ phần tử ở đỉnh ngăn xếp?",
            "options": [
              "delete()",
              "remove()",
              "pop()",
              "clear()"
            ],
            "answerIndex": 2,
            "difficulty": "Easy"
          },
          {
            "id": "l4_q5",
            "question": "Để xem giá trị của phần tử ở đỉnh ngăn xếp mà KHÔNG loại bỏ nó, ta dùng hàm nào?",
            "options": [
              "peek()",
              "top()",
              "front()",
              "get()"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l4_q6",
            "question": "Ngăn xếp thường được ứng dụng trong tính năng nào của các phần mềm soạn thảo?",
            "options": [
              "Lưu file (Save)",
              "In ấn (Print)",
              "Hoàn tác (Undo)",
              "Tìm kiếm (Search)"
            ],
            "answerIndex": 2,
            "difficulty": "Easy"
          },
          {
            "id": "l4_q7",
            "question": "Hàm empty() trong thư viện <stack> có tác dụng gì?",
            "options": [
              "Làm rỗng ngăn xếp",
              "Kiểm tra xem ngăn xếp có đang trống hay không",
              "Xóa phần tử cuối cùng",
              "Tạo ngăn xếp mới"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l4_q8",
            "question": "Khi lấy một phần tử ra khỏi ngăn xếp bằng pop(), phần tử đó nằm ở vị trí nào?",
            "options": [
              "Ở đáy ngăn xếp",
              "Ở giữa ngăn xếp",
              "Ở đỉnh ngăn xếp",
              "Vị trí ngẫu nhiên"
            ],
            "answerIndex": 2,
            "difficulty": "Easy"
          },
          {
            "id": "l4_q9",
            "question": "Cấu trúc dữ liệu Stack giống với ví dụ thực tế nào nhất trong bài học?",
            "options": [
              "Hàng người chờ mua vé",
              "Một chồng đĩa trong quán ăn",
              "Danh bạ điện thoại",
              "Bản đồ thành phố"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l4_q10",
            "question": "Tại sao Stack lại cực kỳ hữu ích trong việc quản lý lịch sử hành động?",
            "options": [
              "Vì nó lưu trữ dữ liệu vĩnh viễn",
              "Vì nó tự động nén dữ liệu",
              "Vì nó cho phép quay ngược thời gian theo đúng trình tự ngược lại",
              "Vì nó chạy rất nhanh"
            ],
            "answerIndex": 2,
            "difficulty": "Medium"
          }
            ],
    "l7": [
  
          {
            "id": "l7_q1",
            "question": "Ý tưởng chính của thuật toán Sắp xếp nổi bọt (Bubble Sort) là gì?",
            "options": [
              "Chia mảng làm hai nửa",
              "Tìm phần tử nhỏ nhất và đưa lên đầu",
              "Lặp đi lặp lại việc đổi chỗ các phần tử kề nhau nếu chúng đứng sai thứ tự",
              "Chèn phần tử vào vị trí thích hợp"
            ],
            "answerIndex": 2,
            "difficulty": "Easy"
          },
          {
            "id": "l7_q2",
            "question": "Sau mỗi vòng lặp (lượt duyệt) của Bubble Sort, phần tử lớn nhất sẽ nằm ở đâu?",
            "options": [
              "Ở đầu mảng",
              "Ở giữa mảng",
              "Được đưa về đúng vị trí cuối cùng của nó",
              "Bị xóa khỏi mảng"
            ],
            "answerIndex": 2,
            "difficulty": "Easy"
          },
          {
            "id": "l7_q3",
            "question": "Thuật toán Bubble Sort tối ưu sẽ dừng lại sớm khi nào?",
            "options": [
              "Khi đã duyệt được một nửa mảng",
              "Khi không còn phép hoán đổi nào cần thực hiện trong một lượt duyệt",
              "Khi tìm thấy số 0",
              "Khi mảng có quá nhiều phần tử"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l7_q4",
            "question": "Trong Bubble Sort, ta thực hiện so sánh các phần tử như thế nào?",
            "options": [
              "So sánh phần tử đầu và phần tử cuối",
              "So sánh từng cặp phần tử kề nhau",
              "So sánh tất cả với phần tử đầu tiên",
              "So sánh ngẫu nhiên"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l7_q5",
            "question": "Biến 'swapped' (kiểu bool) thường được dùng trong code Bubble Sort để làm gì?",
            "options": [
              "Đếm số lần hoán đổi",
              "Lưu giá trị phần tử lớn nhất",
              "Tối ưu hóa: dừng thuật toán sớm nếu mảng đã được sắp xếp",
              "Đảo ngược mảng"
            ],
            "answerIndex": 2,
            "difficulty": "Medium"
          },
          {
            "id": "l7_q6",
            "question": "Nếu trong một lượt duyệt từ đầu đến cuối mảng mà KHÔNG có bất kỳ sự hoán đổi nào xảy ra, điều đó có ý nghĩa gì?",
            "options": [
              "Thuật toán bị lỗi",
              "Mảng đã được sắp xếp hoàn toàn",
              "Cần duyệt thêm một lần nữa",
              "Mảng bị rỗng"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l7_q7",
            "question": "Bubble Sort giống với ví dụ thực tế nào trong bài học?",
            "options": [
              "Xếp bài tú lơ khơ",
              "Một hàng binh lính đổi chỗ cho nhau để người cao nhất đứng cuối hàng",
              "Tìm sách trong thư viện",
              "Chia kẹo cho trẻ em"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l7_q8",
            "question": "Thuật toán Bubble Sort sử dụng cấu trúc điều khiển nào chủ yếu?",
            "options": [
              "If-Else lồng nhau",
              "Switch-Case",
              "Hai vòng lặp lồng nhau",
              "Đệ quy"
            ],
            "answerIndex": 2,
            "difficulty": "Easy"
          },
          {
            "id": "l7_q9",
            "question": "Vòng lặp ngoài trong thuật toán Bubble Sort có vai trò gì?",
            "options": [
              "Thực hiện hoán đổi",
              "Đảm bảo thực hiện đủ số lượt duyệt cần thiết",
              "In mảng ra màn hình",
              "Nhập dữ liệu"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l7_q10",
            "question": "Tại sao thuật toán này lại có tên là 'nổi bọt' (Bubble)?",
            "options": [
              "Vì code của nó có hình bong bóng",
              "Vì nó chạy rất nhẹ nhàng",
              "Vì phần tử lớn nhất sẽ 'nổi' dần lên cuối mảng sau mỗi lượt duyệt",
              "Vì nó dễ bay hơi khỏi bộ nhớ"
            ],
            "answerIndex": 2,
            "difficulty": "Easy"
          }
            ],
    "l8": [
  
          {
            "id": "l8_q1",
            "question": "Ý tưởng cốt lõi của Sắp xếp chọn (Selection Sort) là gì?",
            "options": [
              "Đổi chỗ liên tục các phần tử kề nhau",
              "Chia mảng làm hai nửa và gọi đệ quy",
              "Tìm phần tử nhỏ nhất/lớn nhất trong phần chưa sắp xếp và đưa về đầu phần đó",
              "Chèn phần tử vào mảng đã sắp xếp"
            ],
            "answerIndex": 2,
            "difficulty": "Easy"
          },
          {
            "id": "l8_q2",
            "question": "Về mặt logic, Selection Sort chia mảng thành mấy phần trong quá trình hoạt động?",
            "options": [
              "Không chia phần nào",
              "Hai phần: đã sắp xếp (bên trái) và chưa sắp xếp (bên phải)",
              "Ba phần",
              "Nhiều phần nhỏ bằng nhau"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l8_q3",
            "question": "Ở mỗi bước (mỗi vòng lặp ngoài), Selection Sort thực hiện tối đa bao nhiêu phép hoán đổi (swap)?",
            "options": [
              "Rất nhiều phép hoán đổi",
              "Không có phép hoán đổi nào",
              "Một phép hoán đổi duy nhất",
              "Tùy thuộc vào dữ liệu"
            ],
            "answerIndex": 2,
            "difficulty": "Medium"
          },
          {
            "id": "l8_q4",
            "question": "So với Bubble Sort, Selection Sort có ưu điểm gì nổi bật?",
            "options": [
              "Chạy nhanh hơn gấp 10 lần",
              "Giảm thiểu tối đa số lượng phép hoán đổi, giúp tiết kiệm chi phí ghi dữ liệu",
              "Code ngắn hơn",
              "Không cần dùng vòng lặp"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l8_q5",
            "question": "Trong code Selection Sort, biến 'min_idx' thường được dùng để làm gì?",
            "options": [
              "Lưu giá trị nhỏ nhất",
              "Lưu lại CHỈ SỐ (vị trí) của phần tử nhỏ nhất tìm được trong đoạn chưa sắp xếp",
              "Đếm số lần lặp",
              "Lưu kích thước mảng"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l8_q6",
            "question": "Vòng lặp ngoài (biến i) trong Selection Sort có vai trò gì?",
            "options": [
              "Tìm phần tử nhỏ nhất",
              "Xác định vị trí hiện tại cần đặt phần tử nhỏ nhất vào",
              "In mảng",
              "Hoán đổi phần tử"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l8_q7",
            "question": "Vòng lặp trong (biến j) trong Selection Sort bắt đầu duyệt từ vị trí nào?",
            "options": [
              "Từ đầu mảng (0)",
              "Từ cuối mảng",
              "Từ vị trí ngay sau vị trí hiện tại của vòng lặp ngoài (i + 1)",
              "Từ vị trí i"
            ],
            "answerIndex": 2,
            "difficulty": "Hard"
          },
          {
            "id": "l8_q8",
            "question": "Thuật toán Selection Sort giống với ví dụ thực tế nào trong bài học?",
            "options": [
              "Xếp hàng theo chiều cao",
              "Tìm lá bài nhỏ nhất trong bộ bài lộn xộn và xếp lên đầu",
              "Chia bài cho người chơi",
              "Trộn bài"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l8_q9",
            "question": "Sau mỗi vòng lặp ngoài của Selection Sort, điều gì chắc chắn được đảm bảo?",
            "options": [
              "Toàn bộ mảng đã được sắp xếp",
              "Một vị trí chính xác tuyệt đối được chốt ở đầu mảng (phần đã sắp xếp dài thêm 1)",
              "Mảng bị đảo ngược",
              "Không có gì thay đổi"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l8_q10",
            "question": "Tại sao Selection Sort được coi là thuật toán 'điềm tĩnh' hơn Bubble Sort?",
            "options": [
              "Vì nó chạy chậm hơn",
              "Vì nó không dùng vòng lặp",
              "Vì nó chỉ ghi nhớ vị trí tốt nhất và hoán đổi một lần duy nhất ở cuối mỗi lượt",
              "Vì nó tốn ít bộ nhớ hơn"
            ],
            "answerIndex": 2,
            "difficulty": "Medium"
          }
            ],
    "l10": [
  
          {
            "id": "l10_q1",
            "question": "Mảng cộng dồn (Prefix Sum) là kỹ thuật chủ yếu dùng để làm gì?",
            "options": [
              "Sắp xếp mảng",
              "Tìm phần tử lớn nhất",
              "Tính tổng của bất kỳ đoạn con [L, R] nào trong thời gian O(1)",
              "Đảo ngược mảng"
            ],
            "answerIndex": 2,
            "difficulty": "Easy"
          },
          {
            "id": "l10_q2",
            "question": "Mảng P trong kỹ thuật Prefix Sum lưu trữ giá trị gì tại vị trí P[i]?",
            "options": [
              "Giá trị của phần tử thứ i",
              "Tổng của tất cả các phần tử từ đầu mảng đến vị trí i",
              "Số lượng phần tử chẵn",
              "Tích của các phần tử"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l10_q3",
            "question": "Công thức chuẩn để tính tổng các phần tử từ chỉ số L đến R sử dụng mảng Prefix Sum P là gì?",
            "options": [
              "P[R] + P[L]",
              "P[R] - P[L]",
              "P[R] - P[L-1]",
              "P[R] / P[L]"
            ],
            "answerIndex": 2,
            "difficulty": "Medium"
          },
          {
            "id": "l10_q4",
            "question": "Để xây dựng xong mảng Prefix Sum, ta cần duyệt qua mảng gốc bao nhiêu lần?",
            "options": [
              "Một lần duy nhất",
              "Hai lần",
              "N lần",
              "Không cần duyệt"
            ],
            "answerIndex": 0,
            "difficulty": "Easy"
          },
          {
            "id": "l10_q5",
            "question": "Thời gian (Độ phức tạp) để xây dựng mảng Prefix Sum ban đầu là bao nhiêu?",
            "options": [
              "O(1)",
              "O(log N)",
              "O(N)",
              "O(N^2)"
            ],
            "answerIndex": 2,
            "difficulty": "Medium"
          },
          {
            "id": "l10_q6",
            "question": "Thời gian để thực hiện MỖI truy vấn tính tổng đoạn [L, R] sau khi ĐÃ CÓ mảng Prefix Sum là bao nhiêu?",
            "options": [
              "O(1) - Hằng số",
              "O(log N)",
              "O(N)",
              "O(N^2)"
            ],
            "answerIndex": 0,
            "difficulty": "Medium"
          },
          {
            "id": "l10_q7",
            "question": "Tại sao trong thực hành, người ta thường sử dụng mảng Prefix Sum có kích thước N+1 (1-based index) và P[0] = 0?",
            "options": [
              "Để tốn thêm bộ nhớ",
              "Để công thức P[R] - P[L-1] hoạt động trơn tru, không bị lỗi khi L=1",
              "Để mảng đẹp hơn",
              "Để dễ in ra màn hình"
            ],
            "answerIndex": 1,
            "difficulty": "Hard"
          },
          {
            "id": "l10_q8",
            "question": "Kỹ thuật Prefix Sum là một ví dụ điển hình của sự đánh đổi (trade-off) nào trong lập trình?",
            "options": [
              "Đánh đổi thời gian lấy bộ nhớ",
              "Đánh đổi bộ nhớ (tạo thêm mảng P) để lấy tốc độ xử lý thời gian (truy vấn O(1))",
              "Đánh đổi code ngắn lấy code dài",
              "Đánh đổi độ chính xác lấy tốc độ"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l10_q9",
            "question": "Prefix Sum giống với ví dụ thực tế nào trong bài học?",
            "options": [
              "Đếm số sách trong thư viện",
              "Tính sẵn tổng số lương thực thu được từ ngày 1 đến từng ngày để trả lời nhà vua nhanh chóng",
              "Xếp hàng mua vé",
              "Tìm đường đi ngắn nhất"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l10_q10",
            "question": "Nếu mảng gốc A = [1, 2, 3], mảng Prefix Sum P (1-based, P[0]=0) sẽ có các giá trị nào?",
            "options": [
              "P = [1, 2, 3]",
              "P = [0, 1, 2, 3]",
              "P = [0, 1, 3, 6]",
              "P = [1, 3, 6]"
            ],
            "answerIndex": 2,
            "difficulty": "Hard"
          }
            ],
    "l11": [
  
          {
            "id": "l11_q1",
            "question": "Kỹ thuật Đếm tần suất (Frequency Counting) sử dụng công cụ gì làm nòng cốt?",
            "options": [
              "Vòng lặp While",
              "Một mảng phụ (mảng đếm/mảng đánh dấu)",
              "Hàm đệ quy",
              "Cấu trúc Switch-Case"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l11_q2",
            "question": "Mục đích chính của mảng đếm trong kỹ thuật này là gì?",
            "options": [
              "Lưu trữ các giá trị của mảng gốc",
              "Lưu trữ SỐ LẦN XUẤT HIỆN của các giá trị trong mảng gốc",
              "Sắp xếp mảng gốc",
              "Xóa các phần tử trùng lặp"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l11_q3",
            "question": "Ý tưởng then chốt (cốt lõi) của kỹ thuật đếm tần suất là gì?",
            "options": [
              "Dùng vòng lặp lồng nhau để đếm",
              "Sử dụng chính GIÁ TRỊ của phần tử trong mảng gốc làm CHỈ SỐ (index) cho mảng đếm",
              "Sắp xếp mảng trước khi đếm",
              "Chia mảng làm nhiều phần nhỏ"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l11_q4",
            "question": "Kỹ thuật đếm tần suất giúp giảm thời gian đếm toàn bộ mảng từ O(N^2) xuống còn bao nhiêu?",
            "options": [
              "O(log N)",
              "O(N) - Chỉ cần một lượt duyệt duy nhất",
              "O(1)",
              "O(N log N)"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l11_q5",
            "question": "Lệnh `count[x]++` trong vòng lặp có ý nghĩa gì?",
            "options": [
              "Tăng giá trị của x lên 1",
              "Đi đến 'ngăn kéo' số x và cộng thêm 1 vào số lần xuất hiện ở đó",
              "Tăng kích thước mảng count",
              "Chuyển sang phần tử tiếp theo"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l11_q6",
            "question": "Kỹ thuật đếm tần suất giống với ví dụ thực tế nào trong bài học?",
            "options": [
              "Xếp hàng mua vé",
              "Bỏ phiếu bầu cử lớp trưởng vào các hòm phiếu mang tên từng người",
              "Tìm sách trong thư viện",
              "Tính tổng tiền đi chợ"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l11_q7",
            "question": "Điều kiện lý tưởng nhất để áp dụng mảng đếm (dùng mảng tĩnh) là gì?",
            "options": [
              "Các giá trị là số thực",
              "Các giá trị là chuỗi dài",
              "Các giá trị là số nguyên không âm và nằm trong một phạm vi nhỏ (ví dụ 0 đến 10^6)",
              "Các giá trị là số âm rất lớn"
            ],
            "answerIndex": 2,
            "difficulty": "Medium"
          },
          {
            "id": "l11_q8",
            "question": "Lỗi sai cực kỳ nghiêm trọng nào có thể xảy ra nếu mảng đếm có kích thước nhỏ hơn giá trị lớn nhất trong mảng gốc?",
            "options": [
              "Chương trình chạy chậm",
              "Lỗi truy cập bộ nhớ (Out of bounds)",
              "Kết quả đếm bị âm",
              "Không có lỗi gì"
            ],
            "answerIndex": 1,
            "difficulty": "Medium"
          },
          {
            "id": "l11_q9",
            "question": "Tại sao BẮT BUỘC phải khởi tạo mảng đếm bằng 0 ban đầu (ví dụ: `int count[100] = {0};`)?",
            "options": [
              "Để tiết kiệm bộ nhớ",
              "Để tránh các giá trị rác trong bộ nhớ làm sai lệch kết quả đếm",
              "Để code đẹp hơn",
              "C++ bắt buộc như vậy"
            ],
            "answerIndex": 1,
            "difficulty": "Easy"
          },
          {
            "id": "l11_q10",
            "question": "Nếu các giá trị trong mảng gốc quá lớn (ví dụ 10^9) hoặc là số âm, ta nên dùng cấu trúc dữ liệu nào thay cho mảng tĩnh để đếm tần suất?",
            "options": [
              "std::vector",
              "std::stack",
              "std::map hoặc std::unordered_map",
              "std::queue"
            ],
            "answerIndex": 2,
            "difficulty": "Hard"
          }
            ]
  };

  if (genericQuizzes[lessonId]) return genericQuizzes[lessonId];

  return Array.from({ length: 10 }, (_, i) => ({
    id: `${lessonId}_q${i + 1}`,
    type: "multiple-choice",
    question: `Câu hỏi ${i + 1} về ${title}: Đâu là đặc điểm quan trọng nhất của thuật toán này?`,
    options: [
      "Tốc độ xử lý nhanh (O(log N) hoặc O(N)).",
      "Dễ cài đặt nhưng chạy chậm.",
      "Chỉ dùng được cho mảng nhỏ.",
      "Không yêu cầu bộ nhớ bổ sung."
    ],
    answerIndex: 0,
    difficulty: i < 3 ? "Easy" : i < 7 ? "Medium" : "Hard"
  }));
};

export const ALL_LESSONS: Lesson[] = [
  {
    id: "l1",
    title: "Nhập môn C++: Biến, Kiểu dữ liệu & Phép toán",
    category: "C++ BASIC",
    content: {
      story: "Chào mừng bạn đến với thế giới lập trình C++! Hãy tưởng tượng bạn đang xây dựng một con robot thông minh. Để robot hoạt động, nó cần có 'trí nhớ' để lưu trữ thông tin (Biến), biết phân biệt các loại thông tin khác nhau (Kiểu dữ liệu) và biết thực hiện các phép tính toán (Phép toán). Bài học này sẽ đặt những viên gạch đầu tiên cho hành trình trở thành 'phù thủy lập trình' của bạn!",
      concept: "Trong ngôn ngữ lập trình C++, chúng ta làm việc với các khái niệm cốt lõi sau đây:\n\n1. Biến (Variables): Bạn hãy coi biến như những chiếc hộp đựng đồ trong nhà. Mỗi chiếc hộp cần có một cái tên (định danh) để bạn không bị nhầm lẫn khi tìm kiếm. Khi bạn cất một con số vào hộp, máy tính sẽ dành riêng một vùng trong bộ nhớ RAM để giữ con số đó cho bạn.\n\n2. Kiểu dữ liệu (Data Types): Đây là quy định về loại đồ vật bạn được phép bỏ vào hộp. Ví dụ: hộp kiểu int chỉ đựng được số nguyên (như 1, 2, 100), hộp kiểu double đựng được số thực có dấu phẩy (như 3.14, 9.5), và hộp kiểu char chỉ đựng được duy nhất một ký tự (như 'A', 'b'). Việc chọn đúng kiểu dữ liệu giúp máy tính quản lý bộ nhớ hiệu quả và tránh các lỗi tính toán sai lệch.\n\n3. Phép toán (Operators): Đây là các công cụ để bạn xử lý dữ liệu. Chúng ta có các phép toán cơ bản như cộng (+), trừ (-), nhân (*), chia lấy phần nguyên (/), và đặc biệt là chia lấy phần dư (%) - một phép toán cực kỳ hữu ích để kiểm tra tính chẵn lẻ hoặc chia nhóm.\n\n4. Nhập và Xuất (Input/Output): Để giao tiếp với con người, C++ sử dụng cin (viết tắt của console input) để nhận dữ liệu từ bàn phím và cout (console output) để hiển thị thông tin lên màn hình. Dấu >> đi kèm với cin hướng dữ liệu vào biến, còn dấu << đi kèm với cout hướng dữ liệu ra màn hình.\n\nHướng dẫn khai báo biến:\nCú pháp: Kiểu_dữ_liệu Tên_biến = Giá_trị_khởi_tạo;\nVí dụ: int soLuong = 10; hoặc double diemTrungBinh = 8.5;",
      example: "Khai báo biến: int age = 18; (Biến age kiểu số nguyên, giá trị 18)\nTính toán: int sum = 5 + 10; (Biến sum nhận giá trị 15)",
      idea: "Hãy coi lập trình như việc viết một công thức nấu ăn. Bạn cần chuẩn bị nguyên liệu (Biến & Kiểu dữ liệu) và thực hiện các bước chế biến (Phép toán & Hàm) để tạo ra món ăn ngon (Kết quả chương trình).",
      code: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n    int birthYear;\n\n    cout << \"Chao ban! Hay nhap ten cua ban: \";\n    getline(cin, name);\n\n    cout << \"Ban sinh nam bao nhieu? \";\n    cin >> birthYear;\n\n    int age = 2024 - birthYear;\n\n    cout << \"Rat vui duoc gap \" << name << \"!\" << endl;\n    cout << \"Nam nay ban \" << age << \" tuoi.\" << endl;\n\n    return 0;\n}",
      output: "Chao ban! Hay nhap ten cua ban: Hoang An\nBan sinh nam bao nhieu? 2006\nRat vui duoc gap Hoang An!\nNam nay ban 18 tuoi.",
      explanation: "Chương trình này minh họa cách chúng ta giao tiếp với máy tính thông qua các lệnh nhập và xuất dữ liệu. Đầu tiên, chúng ta khai báo một biến kiểu string tên là name để lưu trữ tên của bạn và một biến kiểu int tên là birthYear để lưu trữ năm sinh. Câu lệnh cout << \"...\" dùng để in ra lời mời nhập dữ liệu. Hàm getline(cin, name) rất quan trọng vì nó cho phép bạn nhập cả họ và tên có dấu cách, trong khi lệnh cin >> birthYear dùng để đọc một số nguyên đơn giản. Sau khi có dữ liệu, máy tính thực hiện phép toán trừ (2024 - birthYear) để tính ra tuổi của bạn. Cuối cùng, chúng ta dùng cout để in ra lời chào thân thiện kèm theo số tuổi vừa tính được. Dấu endl ở cuối câu lệnh giúp con trỏ chuột xuống dòng mới, làm cho kết quả hiển thị trên màn hình trông gọn gàng và chuyên nghiệp hơn.",
      simpleExplanation: "Giống như việc bạn có những chiếc hộp đựng kẹo. Bạn hỏi bạn mình tên gì và sinh năm bao nhiêu, sau đó bạn ghi tên họ lên hộp và tính toán xem họ bao nhiêu tuổi để tặng đúng số kẹo tương ứng! Thật thú vị phải không?",
      whenToUse: "Sử dụng khi bạn muốn chương trình của mình có thể tương tác với người dùng, nhận thông tin từ họ và xử lý thông tin đó để đưa ra kết quả cá nhân hóa.",
      commonMistakes: "1. Quên dấu chấm phẩy ';' ở cuối mỗi câu lệnh.\n2. Quên khai báo kiểu dữ liệu cho biến trước khi sử dụng.\n3. Nhầm lẫn giữa dấu >> (dùng với cin) và dấu << (dùng với cout).",
      quickTips: "Luôn đặt tên biến gợi nhớ (ví dụ: 'tong' thay vì 't', 'tuoi' thay vì 'x') để mã nguồn của bạn trở nên dễ đọc và chuyên nghiệp hơn!",
      examples: [
        {
          title: "1. Kiểu dữ liệu cơ bản",
          description: "C++ có nhiều kiểu dữ liệu để lưu trữ các loại thông tin khác nhau. Hãy xem cách khai báo và in chúng ra một cách chi tiết.",
          code: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int soNguyen = 100;          // Lưu trữ số nguyên\n    double soThuc = 3.14;        // Lưu trữ số thực (số có phần thập phân)\n    char kyTu = 'A';             // Lưu trữ một ký tự duy nhất (đặt trong nháy đơn)\n    bool dungSai = true;         // Lưu trữ giá trị logic Đúng (1) hoặc Sai (0)\n    string chuoi = \"Hello C++\";  // Lưu trữ một chuỗi văn bản (đặt trong nháy kép)\n\n    cout << \"So nguyen: \" << soNguyen << endl;\n    cout << \"So thuc: \" << soThuc << endl;\n    cout << \"Ky tu: \" << kyTu << endl;\n    cout << \"Logic: \" << dungSai << endl;\n    cout << \"Van ban: \" << chuoi << endl;\n\n    return 0;\n}",
          output: "So nguyen: 100\nSo thuc: 3.14\nKy tu: A\nLogic: 1\nVan ban: Hello C++"
        },
        {
          title: "2. Các phép toán cơ bản",
          description: "Bạn có thể thực hiện các phép tính cộng, trừ, nhân, chia và chia lấy dư (%) trong C++. Lưu ý phép chia số nguyên sẽ làm tròn xuống.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 10, b = 3;\n    \n    cout << \"Tong (a + b) = \" << a + b << endl;\n    cout << \"Hieu (a - b) = \" << a - b << endl;\n    cout << \"Tich (a * b) = \" << a * b << endl;\n    cout << \"Chia nguyen (a / b) = \" << a / b << endl;\n    cout << \"Chia lay du (a % b) = \" << a % b << endl;\n\n    return 0;\n}",
          output: "Tong (a + b) = 13\nHieu (a - b) = 7\ Tich (a * b) = 30\nChia nguyen (a / b) = 3\nChia lay du (a % b) = 1"
        },
        {
          title: "3. Nhập dữ liệu từ bàn phím (cin)",
          description: "Sử dụng 'cin' để nhận dữ liệu từ người dùng. Đây là cách chương trình tương tác trực tiếp với bạn!",
          code: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n    int age;\n\n    cout << \"Nhap ten cua ban: \";\n    cin >> name; \n\n    cout << \"Nhap tuoi cua ban: \";\n    cin >> age;\n\n    cout << \"Chao \" << name << \", ban \" << age << \" tuoi!\" << endl;\n\n    return 0;\n}",
          output: "Nhap ten cua ban: An\nNhap tuoi cua ban: 18\nChao An, ban 18 tuoi!"
        }
      ],
      steps: [
        { line: 6, explanation: "Khai báo biến name kiểu string để lưu trữ tên." },
        { line: 7, explanation: "Khai báo biến birthYear kiểu int để lưu trữ năm sinh." },
        { line: 9, explanation: "In ra lời mời nhập tên." },
        { line: 10, explanation: "Sử dụng getline để đọc cả dòng văn bản vào biến name." },
        { line: 13, explanation: "Sử dụng cin để đọc số nguyên vào biến birthYear." },
        { line: 15, explanation: "Tính toán tuổi bằng cách lấy năm hiện tại trừ đi năm sinh." },
        { line: 17, explanation: "In ra lời chào và kết quả tuổi vừa tính được." }
      ],
      examplePractice: ALL_PRACTICES["l1"][0]
    },
    quizzes: generateQuizzes("l1", "Biến & Kiểu dữ liệu"),
    practices: generatePractices("l1", "Biến & Kiểu dữ liệu")
  },
  {
    id: "l2",
    title: "Cấu trúc rẽ nhánh: If-Else",
    category: "C++ BASIC",
    content: {
      story: "Hãy tưởng tượng bạn đang lái một chiếc xe tự hành. Khi gặp ngã ba, xe cần quyết định rẽ trái hay rẽ phải dựa trên biển báo. Nếu biển báo ghi 'Trái', xe rẽ trái. Ngược lại, xe rẽ phải. Đây chính là cách If-Else hoạt động!",
      concept: "Cấu trúc If-Else dùng để kiểm tra một điều kiện. Nếu điều kiện đúng, khối lệnh trong 'if' sẽ được thực thi. Nếu sai, khối lệnh trong 'else' (nếu có) sẽ được thực thi.",
      example: "if (age >= 18) cout << \"Ban da truong thanh\"; else cout << \"Ban con nho\";",
      idea: "Điều khiển luồng chương trình giống như việc lập bản đồ chỉ đường. Bạn đưa ra các quyết định dựa trên điều kiện để máy tính thực hiện các logic khác nhau.",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 18;\n    if (age >= 18) {\n        cout << \"Ban da truong thanh\";\n    } else {\n        cout << \"Ban con nho\";\n    }\n    return 0;\n}",
      output: "Ban da truong thanh",
      explanation: "Chương trình sử dụng 'if' để kiểm tra một biểu thức logic. Nếu biểu thức trả về true (đúng), các câu lệnh bên trong dấu ngoặc nhọn {} sẽ chạy.",
      simpleExplanation: "If-Else giống như việc chọn đường đi: Nếu trời mưa thì mang ô, nếu không thì thôi!",
      whenToUse: "Sử dụng khi bạn cần máy tính đưa ra quyết định dựa trên dữ liệu (ví dụ: kiểm tra mật khẩu, kiểm tra số dư tài khoản).",
      commonMistakes: "1. Quên dấu ngoặc nhọn {} khi có nhiều câu lệnh.\n2. Nhầm lẫn giữa dấu gán (=) và dấu so sánh (==).\n3. Quên dấu chấm phẩy ';' sau các câu lệnh bên trong.",
      quickTips: "Luôn thụt lề code (indentation) để dễ dàng theo dõi các khối lệnh lồng nhau!",
      examples: [
        {
          title: "1. Kiểm tra số chẵn lẻ",
          description: "Sử dụng toán tử chia lấy dư (%) để kiểm tra xem một số có chia hết cho 2 hay không.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cout << \"Nhap mot so: \";\n    cin >> n;\n\n    if (n % 2 == 0) {\n        cout << n << \" la so chan.\" << endl;\n    } else {\n        cout << n << \" la so le.\" << endl;\n    }\n\n    return 0;\n}",
          output: "Nhap mot so: 7\n7 la so le."
        },
        {
          title: "2. Xếp loại học lực",
          description: "Sử dụng cấu trúc if-else if-else để kiểm tra nhiều điều kiện liên tiếp.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    double score;\n    cout << \"Nhap diem cua ban (0-10): \";\n    cin >> score;\n\n    if (score >= 8.0) {\n        cout << \"Xep loai: GIOI\" << endl;\n    } else if (score >= 6.5) {\n        cout << \"Xep loai: KHA\" << endl;\n    } else if (score >= 5.0) {\n        cout << \"Xep loai: TRUNG BINH\" << endl;\n    } else {\n        cout << \"Xep loai: YEU\" << endl;\n    }\n\n    return 0;\n}",
          output: "Nhap diem cua ban (0-10): 7.5\nXep loai: KHA"
        }
      ],
      steps: [
        { line: 9, explanation: "Kiểm tra xem n có chia hết cho 2 không." }
      ]
    },
    quizzes: generateQuizzes("l2", "Cấu trúc rẽ nhánh If-Else"),
    practices: generatePractices("l2", "Cấu trúc rẽ nhánh If-Else")
  },
  {
    id: "l2_switch",
    title: "Cấu trúc rẽ nhánh: Switch-Case",
    category: "C++ BASIC",
    content: {
      story: "Hãy tưởng tượng bạn đang ở trong một tòa nhà có 5 tầng. Bạn bước vào thang máy và nhấn nút số tầng. Thang máy sẽ đưa bạn đến đúng tầng đó. Switch-Case giống như bảng điều khiển thang máy: nó nhảy thẳng đến 'tầng' (case) tương ứng với giá trị bạn chọn.",
      concept: "Switch-Case là một cách viết khác của if-else if khi bạn cần so sánh một biến với nhiều giá trị cụ thể (thường là số nguyên hoặc ký tự).",
      example: "switch(day) { case 2: cout << \"Thu Hai\"; break; default: cout << \"Khong hop le\"; }",
      idea: "Sử dụng Switch-Case giúp code sạch sẽ và dễ đọc hơn khi có quá nhiều trường hợp cần so sánh với cùng một biến.",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int day = 2;\n    switch (day) {\n        case 2: cout << \"Thu Hai\"; break;\n        default: cout << \"Khong hop le\";\n    }\n    return 0;\n}",
      output: "Thu Hai",
      explanation: "Lệnh 'switch' nhận vào một biến, sau đó so sánh với các 'case'. Lệnh 'break' cực kỳ quan trọng để thoát khỏi switch sau khi tìm thấy case đúng.",
      simpleExplanation: "Switch-Case giống như việc chọn món trong menu: Bạn chọn số 1 thì ra Phở, số 2 thì ra Bún!",
      whenToUse: "Sử dụng khi bạn có một danh sách các giá trị cụ thể để so sánh (ví dụ: các ngày trong tuần, các lựa chọn trong menu).",
      commonMistakes: "1. Quên lệnh 'break' (khiến chương trình chạy tiếp xuống các case bên dưới - lỗi fall-through).\n2. Quên trường hợp 'default' để xử lý các giá trị không mong muốn.",
      quickTips: "Switch-Case chỉ hoạt động với các kiểu dữ liệu rời rạc như int, char, enum. Không dùng được với float hoặc string!",
      examples: [
        {
          title: "1. Chọn thứ trong tuần",
          description: "Nhập một số từ 2 đến 8 và in ra thứ tương ứng.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int day;\n    cout << \"Nhap mot so (2-8): \";\n    cin >> day;\n\n    switch (day) {\n        case 2: cout << \"Thu Hai\"; break;\n        case 3: cout << \"Thu Ba\"; break;\n        case 4: cout << \"Thu Tu\"; break;\n        case 5: cout << \"Thu Nam\"; break;\n        case 6: cout << \"Thu Sau\"; break;\n        case 7: cout << \"Thu Bay\"; break;\n        case 8: cout << \"Chu Nhat\"; break;\n        default: cout << \"Khong hop le!\";\n    }\n\n    return 0;\n}",
          output: "Nhap mot so (2-8): 4\nThu Tu"
        }
      ]
    },
    quizzes: generateQuizzes("l2_switch", "Cấu trúc rẽ nhánh Switch-Case"),
    practices: generatePractices("l2_switch", "Cấu trúc rẽ nhánh Switch-Case")
  },
  {
    id: "loop_1",
    title: "Vòng lặp For: Kiểm soát số lần lặp",
    category: "LOOPS",
    content: {
      story: "Hãy tưởng tượng bạn là một vận động viên điền kinh đang chạy quanh sân vận động. Huấn luyện viên yêu cầu bạn chạy đúng 10 vòng. Bạn bắt đầu từ vạch xuất phát (i = 1), mỗi khi chạy xong một vòng bạn lại tự nhủ 'Mình đã chạy được i vòng rồi' và tăng số vòng lên (i++). Bạn cứ chạy như vậy cho đến khi i > 10 thì dừng lại. Vòng lặp For chính là cách máy tính thực hiện những công việc lặp lại với số lần biết trước một cách cực kỳ chính xác và bền bỉ!",
      concept: "Vòng lặp For được sử dụng khi bạn biết chính xác số lần muốn lặp lại một khối lệnh. \nCấu trúc: for (khởi_tạo; điều_kiện; cập_nhật) { // Khối lệnh }\n- Khởi tạo: Chạy duy nhất một lần khi bắt đầu vòng lặp.\n- Điều kiện: Kiểm tra trước mỗi lượt lặp. Nếu đúng thì lặp tiếp, nếu sai thì thoát.\n- Cập nhật: Chạy sau mỗi lượt lặp để thay đổi giá trị biến đếm.",
      example: "for (int i = 1; i <= 10; i++) {\n    cout << i << \" \";\n}",
      idea: "Sử dụng vòng lặp for để duyệt qua một dãy số, duyệt mảng, hoặc thực hiện một hành động lặp lại N lần. Đây là vòng lặp phổ biến nhất trong lập trình C++ vì tính rõ ràng và dễ kiểm soát của nó.",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 10; i++) {\n        cout << i << \" \";\n    }\n    return 0;\n}",
      output: "1 2 3 4 5 6 7 8 9 10",
      examples: [
        {
          title: "1. In ngôi sao",
          description: "Sử dụng vòng lặp for để in ra một số lượng dấu sao nhất định.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cout << \"Ban muon in bao nhieu ngoi sao? \";\n    cin >> n;\n\n    cout << \"Ket qua: \";\n    for (int i = 1; i <= n; i++) {\n        cout << \"*\";\n    }\n    cout << endl;\n\n    return 0;\n}",
          output: "Ban muon in bao nhieu ngoi sao? 5\nKet qua: *****"
        },
        {
          title: "2. Tính tổng từ 1 đến N",
          description: "Sử dụng vòng lặp for để cộng dồn các số từ 1 đến N.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, sum = 0;\n    cout << \"Nhap N: \";\n    cin >> n;\n\n    for (int i = 1; i <= n; i++) {\n        sum += i;\n    }\n\n    cout << \"Tong tu 1 den \" << n << \" la: \" << sum << endl;\n    return 0;\n}",
          output: "Nhap N: 10\nTong tu 1 den 10 la: 55"
        }
      ],
      explanation: "Trong ví dụ này, vòng lặp for bắt đầu với i = 1. Mỗi lần lặp, nó in ra một dấu sao '*' và sau đó tăng i lên 1 (i++). Vòng lặp sẽ tiếp tục chừng nào i vẫn còn nhỏ hơn hoặc bằng n. Nếu bạn nhập n = 5, vòng lặp sẽ chạy đúng 5 lần, tạo ra 5 dấu sao trên màn hình.",
      simpleExplanation: "Vòng lặp For giống như việc bạn đếm ngón tay: 1, 2, 3, 4, 5. Mỗi khi đếm một ngón, bạn làm một việc gì đó (như vỗ tay). Khi đã đếm đủ 5 ngón, bạn dừng lại.",
      whenToUse: "Sử dụng khi bạn biết trước số lần cần lặp (ví dụ: in 10 dòng, duyệt mảng có N phần tử, tính tổng từ 1 đến 100).",
      commonMistakes: "1. Quên cập nhật biến đếm (dẫn đến vòng lặp vô tận).\n2. Sai điều kiện dừng (lặp thừa hoặc thiếu 1 lần - lỗi Off-by-one).\n3. Dùng dấu chấm phẩy ';' ngay sau lệnh for (khiến vòng lặp không thực hiện khối lệnh bên dưới).",
      quickTips: "Bạn có thể dùng 'i--' để lặp lùi từ lớn đến nhỏ, ví dụ: for (int i = 10; i >= 1; i--).",
      steps: [
        { line: 10, explanation: "Khởi tạo i = 1 và kiểm tra điều kiện i <= n." },
        { line: 11, explanation: "Thực hiện in dấu sao ra màn hình." },
        { line: 10, explanation: "Tăng i lên 1 và quay lại bước kiểm tra điều kiện." }
      ]
    },
    quizzes: generateQuizzes("loop_1", "Vòng lặp For"),
    practices: generatePractices("loop_1", "Vòng lặp For")
  },
  {
    id: "loop_2",
    title: "Vòng lặp While: Lặp theo điều kiện",
    category: "LOOPS",
    content: {
      story: "Hãy tưởng tượng bạn đang ăn một bát phở ngon tuyệt. Bạn cứ ăn từng miếng một 'chừng nào' bát phở vẫn còn. Bạn không biết chính xác mình sẽ ăn bao nhiêu miếng, nhưng bạn biết chắc chắn khi nào mình sẽ dừng lại: đó là khi bát phở đã hết sạch! Vòng lặp While hoạt động y hệt như vậy: nó thực hiện công việc chừng nào một điều kiện nào đó vẫn còn đúng, bất kể bạn phải lặp lại bao nhiêu lần.",
      concept: "Vòng lặp While được sử dụng khi bạn không biết trước số lần lặp, nhưng biết điều kiện để dừng lại.\nCấu trúc: while (điều_kiện) { // Khối lệnh }\n- Điều kiện được kiểm tra TRƯỚC khi thực hiện khối lệnh.\n- Nếu điều kiện sai ngay từ đầu, khối lệnh sẽ không bao giờ được chạy.",
      example: "int i = 1;\nwhile (i <= 5) {\n    cout << i << \" \";\n    i++;\n}",
      idea: "Sử dụng vòng lặp while khi số lần lặp phụ thuộc vào một sự kiện hoặc một trạng thái thay đổi trong quá trình chạy (ví dụ: đọc file cho đến khi hết, chờ người dùng nhập đúng mật khẩu, hoặc xử lý một con số cho đến khi nó bằng 0).",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int i = 1;\n    while (i <= 5) {\n        cout << i << \" \";\n        i++;\n    }\n    return 0;\n}",
      output: "1 2 3 4 5",
      examples: [
        {
          title: "1. Nhập số cho đến khi gặp 0",
          description: "Chương trình sẽ lặp lại việc nhập dữ liệu cho đến khi người dùng nhập số 0.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cout << \"Nhap mot so nguyen duong (nhap 0 de dung): \";\n    \n    while (cin >> n && n != 0) {\n        cout << \"Ban vua nhap: \" << n << endl;\n        cout << \"Nhap tiep: \";\n    }\n    \n    cout << \"Tam biet!\" << endl;\n    return 0;\n}",
          output: "Nhap mot so nguyen duong (nhap 0 de dung): 5\nBan vua nhap: 5\nNhap tiep: 0\nTam biet!"
        },
        {
          title: "2. Tìm ước chung lớn nhất (Euclid)",
          description: "Sử dụng vòng lặp while để tìm UCLN của hai số a và b.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cout << \"Nhap a va b: \";\n    cin >> a >> b;\n\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n\n    cout << \"UCLN la: \" << a << endl;\n    return 0;\n}",
          output: "Nhap a va b: 24 36\nUCLN la: 12"
        }
      ],
      explanation: "Trong ví dụ này, chương trình sẽ liên tục yêu cầu bạn nhập một số. Chừng nào số bạn nhập khác 0, vòng lặp while vẫn tiếp tục chạy và in ra số đó. Ngay khi bạn nhập số 0, điều kiện `n != 0` trở thành sai, và máy tính sẽ thoát khỏi vòng lặp để in lời chào tạm biệt.",
      simpleExplanation: "Vòng lặp While giống như việc bạn đi bộ dưới mưa: chừng nào trời còn mưa, bạn vẫn còn che ô. Khi trời tạnh mưa, bạn mới cất ô đi.",
      whenToUse: "Sử dụng khi số lần lặp không cố định, phụ thuộc vào dữ liệu đầu vào hoặc kết quả của các phép tính bên trong vòng lặp.",
      commonMistakes: "1. Quên thay đổi giá trị của biến trong điều kiện (gây vòng lặp vô tận).\n2. Điều kiện sai ngay từ đầu khiến vòng lặp không bao giờ chạy.\n3. Nhầm lẫn giữa while và do-while.",
      quickTips: "Hãy luôn đảm bảo rằng bên trong vòng lặp có một câu lệnh nào đó làm cho điều kiện của while cuối cùng sẽ trở thành sai!",
      steps: [
        { line: 8, explanation: "Kiểm tra điều kiện: Nếu n khác 0 thì mới vào vòng lặp." },
        { line: 9, explanation: "Thực hiện in giá trị n vừa nhập." },
        { line: 8, explanation: "Quay lại kiểm tra điều kiện với giá trị n mới." }
      ]
    },
    quizzes: generateQuizzes("loop_2", "Vòng lặp While"),
    practices: generatePractices("loop_2", "Vòng lặp While")
  },
  {
    id: "loop_3",
    title: "Vòng lặp lồng nhau: Không gian 2 chiều",
    category: "LOOPS",
    content: {
      story: "Hãy tưởng tượng bạn là một người thợ lát gạch sàn nhà. Sàn nhà có 5 hàng, mỗi hàng có 10 viên gạch. Để lát hết sàn, bạn thực hiện như sau: Với mỗi hàng (vòng lặp ngoài), bạn đi từ trái sang phải để lát từng viên gạch (vòng lặp trong). Khi lát xong 10 viên của hàng 1, bạn mới chuyển sang hàng 2 và lại lát tiếp 10 viên nữa. Cứ như vậy cho đến khi đủ 5 hàng. Vòng lặp lồng nhau giúp bạn xử lý các không gian hai chiều hoặc các tổ hợp phức tạp một cách dễ dàng!",
      concept: "Vòng lặp lồng nhau là khi bạn đặt một vòng lặp bên trong một vòng lặp khác. \n- Vòng lặp ngoài (Outer loop) chạy một lần thì vòng lặp trong (Inner loop) sẽ chạy hết tất cả các lượt của nó.\n- Tổng số lần lặp sẽ bằng (Số lần lặp ngoài) x (Số lần lặp trong).",
      example: "for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 2; j++) {\n        cout << \"(\" << i << \",\" << j << \") \";\n    }\n}",
      idea: "Sử dụng vòng lặp lồng nhau để xử lý ma trận (mảng 2 chiều), vẽ các hình học (hình vuông, hình tam giác bằng dấu sao), hoặc liệt kê các cặp tổ hợp (ví dụ: liệt kê tất cả các cặp học sinh trong lớp).",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 3; i++) {\n        for (int j = 1; j <= 2; j++) {\n            cout << \"(\" << i << \",\" << j << \") \";\n        }\n    }\n    return 0;\n}",
      output: "(1,1) (1,2) (2,1) (2,2) (3,1) (3,2)",
      examples: [
        {
          title: "1. Vẽ hình tam giác sao",
          description: "Sử dụng vòng lặp lồng nhau để in ra các dấu sao theo hình tam giác.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int h;\n    cout << \"Nhap chieu cao tam giac: \";\n    cin >> h;\n\n    for (int i = 1; i <= h; i++) {\n        for (int j = 1; j <= i; j++) {\n            cout << \"*\";\n        }\n        cout << endl; // Xuong dong sau khi in xong mot hang\n    }\n\n    return 0;\n}",
          output: "Nhap chieu cao tam giac: 4\n*\n**\n***\n****"
        },
        {
          title: "2. Bảng cửu chương",
          description: "Sử dụng vòng lặp lồng nhau để in ra bảng cửu chương từ 2 đến 9.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 2; i <= 9; i++) {\n        cout << \"Bang cuu chuong \" << i << \":\" << endl;\n        for (int j = 1; j <= 10; j++) {\n            cout << i << \" x \" << j << \" = \" << i * j << endl;\n        }\n        cout << \"------------------\" << endl;\n    }\n    return 0;\n}",
          output: "Bang cuu chuong 2:\n2 x 1 = 2\n2 x 2 = 4\n..."
        }
      ],
      explanation: "Trong ví dụ vẽ hình tam giác này, vòng lặp ngoài (biến i) đại diện cho số hàng của tam giác. Với mỗi hàng thứ i, vòng lặp trong (biến j) sẽ chạy từ 1 đến i để in ra đúng i dấu sao. Ví dụ ở hàng thứ 3 (i=3), vòng lặp trong sẽ in ra 3 dấu sao. Sau khi vòng lặp trong kết thúc, lệnh `cout << endl;` giúp chúng ta xuống dòng để bắt đầu hàng tiếp theo.",
      simpleExplanation: "Vòng lặp lồng nhau giống như kim giờ và kim phút của đồng hồ. Kim giờ (vòng lặp ngoài) nhích một nấc thì kim phút (vòng lặp trong) phải quay hết một vòng 60 phút.",
      whenToUse: "Sử dụng khi làm việc với mảng 2 chiều, bảng cửu chương, hoặc các bài toán cần so sánh từng cặp phần tử trong một danh sách.",
      commonMistakes: "1. Dùng chung một biến đếm (ví dụ cả hai đều dùng 'i') khiến vòng lặp chạy sai.\n2. Lồng quá nhiều tầng vòng lặp (3, 4 tầng) làm chương trình chạy cực chậm (độ phức tạp tăng theo cấp số nhân).\n3. Quên xuống dòng ở vòng lặp ngoài khi vẽ hình.",
      quickTips: "Luôn đặt tên biến đếm khác nhau (thường là i, j, k) để tránh nhầm lẫn và sai sót!",
      steps: [
        { line: 9, explanation: "Vòng lặp ngoài điều khiển số hàng (từ 1 đến h)." },
        { line: 10, explanation: "Vòng lặp trong in số dấu sao tương ứng với số hàng hiện tại." },
        { line: 13, explanation: "Xuống dòng để chuẩn bị cho hàng tiếp theo." }
      ]
    },
    quizzes: generateQuizzes("loop_3", "Vòng lặp lồng nhau"),
    practices: generatePractices("loop_3", "Vòng lặp lồng nhau")
  },
  {
    id: "loop_4",
    title: "Lệnh Break & Continue: Kiểm soát tối thượng",
    category: "LOOPS",
    content: {
      story: "Hãy tưởng tượng bạn đang đi siêu thị mua táo. Bạn dự định mua 10 quả (vòng lặp for 10 lần). \n- Trường hợp 1: Bạn đang nhặt táo thì bỗng nhiên thấy một con sâu to đùng trong rổ táo. Bạn sợ quá và quyết định 'dừng ngay lập tức' việc mua táo lại và đi về. Đó chính là lệnh **Break**!\n- Trường hợp 2: Bạn đang nhặt táo, quả thứ 5 bị dập. Bạn không lấy quả đó mà 'bỏ qua' để nhặt tiếp quả thứ 6. Đó chính là lệnh **Continue**!",
      concept: "Break và Continue là hai lệnh điều khiển vòng lặp mạnh mẽ:\n- **Break**: Thoát khỏi vòng lặp ngay lập tức, bỏ qua tất cả các lượt lặp còn lại.\n- **Continue**: Bỏ qua các lệnh còn lại trong lượt lặp HIỆN TẠI và nhảy ngay sang lượt lặp tiếp theo.",
      example: "for (int i = 1; i <= 10; i++) {\n    if (i == 5) break; // Dung khi i bang 5\n    if (i % 2 == 0) continue; // Bo qua so chan\n    cout << i << \" \";\n}",
      idea: "Dùng Break khi bạn đã tìm thấy kết quả mong muốn và không cần tìm tiếp (tiết kiệm thời gian). Dùng Continue khi bạn muốn lọc bỏ các trường hợp không thỏa mãn và chỉ xử lý các trường hợp đặc biệt.",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 10; i++) {\n        if (i == 5) break;\n        if (i % 2 == 0) continue;\n        cout << i << \" \";\n    }\n    return 0;\n}",
      output: "1 3",
      examples: [
        {
          title: "1. Sử dụng Continue để lọc số",
          description: "In các số lẻ từ 1 đến 10, bỏ qua số 7.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Cac so le tu 1 den 10 (bo qua so 7): \";\n    for (int i = 1; i <= 10; i++) {\n        if (i % 2 == 0) continue; // Bo qua so chan\n        if (i == 7) continue;    // Bo qua so 7\n        cout << i << \" \";\n    }\n    return 0;\n}",
          output: "Cac so le tu 1 den 10 (bo qua so 7): 1 3 5 9 "
        },
        {
          title: "2. Sử dụng Break để tìm kiếm",
          description: "Tìm số đầu tiên trong khoảng 1-100 chia hết cho cả 3 và 4.",
          code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Tim so dau tien chia het cho 3 va 4: \";\n    for (int i = 1; i <= 100; i++) {\n        if (i % 3 == 0 && i % 4 == 0) {\n            cout << i << endl;\n            break; // Tim thay roi thi dung lai luon\n        }\n    }\n    return 0;\n}",
          output: "Tim so dau tien chia het cho 3 va 4: 12"
        }
      ],
      explanation: "Trong đoạn mã trên, ở vòng lặp đầu tiên, `continue` giúp chúng ta bỏ qua các số chẵn và số 7. Máy tính sẽ nhảy thẳng lên bước `i++` mà không thực hiện lệnh `cout`. Ở vòng lặp thứ hai, chúng ta tìm số đầu tiên chia hết cho cả 3 và 4. Khi tìm thấy số 12, lệnh `break` sẽ kết thúc vòng lặp ngay lập tức.",
      simpleExplanation: "Break là 'Thôi không làm nữa!', còn Continue là 'Quả này hỏng, làm quả tiếp theo đi!'",
      whenToUse: "Sử dụng Break để tối ưu hiệu suất khi đã có kết quả. Sử dụng Continue để làm sạch dữ liệu hoặc bỏ qua các trường hợp ngoại lệ.",
      commonMistakes: "1. Nhầm lẫn giữa break và continue.\n2. Dùng break trong vòng lặp lồng nhau: nó chỉ thoát khỏi vòng lặp TRONG CÙNG chứa nó.\n3. Quên cập nhật biến đếm trước khi dùng continue trong vòng lặp while.",
      quickTips: "Trong vòng lặp while, hãy cẩn thận đặt lệnh `i++` TRƯỚC lệnh `continue` để tránh bị kẹt mãi mãi tại một giá trị!",
      steps: [
        { line: 7, explanation: "Nếu i là số chẵn, nhảy ngay sang lượt lặp tiếp theo." },
        { line: 8, explanation: "Nếu i bằng 7, cũng nhảy sang lượt lặp tiếp theo." },
        { line: 15, explanation: "Khi tìm thấy số 12, thoát hẳn khỏi vòng lặp." }
      ]
    },
    quizzes: generateQuizzes("loop_4", "Break & Continue"),
    practices: generatePractices("loop_4", "Break & Continue")
  },

  {
    id: "l3",
    title: "Đệ quy (Recursion)",
    category: "C++ BASIC",
    content: {
      story: "Hãy tưởng tượng bạn đang đứng trước hai tấm gương đối diện nhau. Bạn thấy hình ảnh của mình trong gương, và trong cái gương đó lại có một cái gương nữa, và cứ thế mãi mãi... Đó chính là hình ảnh trực quan nhất của đệ quy! Trong lập trình, đệ quy là khi một hàm tự gọi lại chính nó để giải quyết một vấn đề lớn bằng cách chia nhỏ nó thành những vấn đề tương tự nhưng đơn giản hơn.",
      concept: "Đệ quy (Recursion) là một kỹ thuật lập trình vô cùng mạnh mẽ và thú vị, trong đó một hàm tự gọi lại chính nó để giải quyết một bài toán lớn bằng cách chia nhỏ nó thành các bài toán tương tự nhưng có quy mô nhỏ hơn. Một hàm đệ quy chuẩn mực luôn phải bao gồm hai thành phần sống còn:\n\n1. Trường hợp cơ sở (Base Case): Đây là điểm dừng của đệ quy. Nếu không có điểm dừng này, hàm sẽ tự gọi mình mãi mãi cho đến khi bộ nhớ máy tính bị cạn kiệt (gây ra lỗi Stack Overflow). Hãy coi nó như chiếc phanh an toàn của bạn.\n\n2. Bước đệ quy (Recursive Step): Đây là nơi hàm thực hiện công việc bằng cách tự gọi lại chính mình với một dữ liệu đầu vào nhỏ hơn hoặc đơn giản hơn. Qua mỗi lần gọi, chúng ta tiến gần hơn đến trường hợp cơ sở.\n\nHướng dẫn khai báo hàm đệ quy:\nCú pháp: <Kiểu trả về> <Tên hàm>(<Tham số>) {\n    if (<Điều kiện dừng>) return <Giá trị cơ sở>;\n    return <Xử lý kết hợp với gọi lại hàm>(<Tham số mới>);\n}",
      example: "int factorial(int n) {\n    if (n == 1) return 1; // Điểm dừng (Base Case)\n    return n * factorial(n - 1); // Bước đệ quy\n}",
      idea: "Ý tưởng của đệ quy là 'chia để trị'. Thay vì cố gắng giải quyết một khối lượng công việc khổng lồ ngay lập tức, chúng ta chỉ làm một phần nhỏ và giao phần còn lại cho 'phiên bản khác' của chính mình xử lý. Quá trình này lặp lại cho đến khi công việc trở nên cực kỳ đơn giản (trường hợp cơ sở) thì chúng ta bắt đầu tổng hợp kết quả từ dưới lên trên. Hãy coi nó như việc bạn đang leo xuống một cái hố sâu: bạn cứ đi xuống từng bậc cho đến khi chạm đáy, sau đó bạn nhặt kho báu ở đáy và mang ngược lên từng bậc để trở lại mặt đất với thành quả cuối cùng.",
      code: "#include <iostream>\nusing namespace std;\n\nint factorial(int n) {\n    if (n <= 1) return 1; // Điểm dừng: 0! = 1! = 1\n    return n * factorial(n - 1); // Gọi đệ quy với bài toán nhỏ hơn\n}\n\nint main() {\n    int n;\n    cout << \"Nhap so can tinh giai thua: \";\n    cin >> n;\n    cout << n << \"! = \" << factorial(n) << endl;\n    return 0;\n}",
      output: "Nhap so can tinh giai thua: 5\n5! = 120",
      explanation: "Trong ví dụ tính giai thừa (5!), hàm sẽ hoạt động theo một trình tự xếp chồng: Đầu tiên nó gọi factorial(5), hàm này sẽ tạm dừng để chờ kết quả của factorial(4). Cứ thế, các lời gọi hàm xếp chồng lên nhau: 5 * (4 * (3 * (2 * 1))). Khi chạm đến factorial(1), nó trả về giá trị 1 ngay lập tức mà không gọi thêm hàm nào nữa. Lúc này, 'phép màu' xảy ra: các kết quả bắt đầu được trả ngược về các tầng phía trên: 2*1=2, sau đó 3*2=6, rồi 4*6=24, và cuối cùng là 5*24=120. Đây chính là quá trình 'mở' và 'đóng' các tầng đệ quy để đi đến đáp án cuối cùng một cách logic và khoa học.",
      simpleExplanation: "Đệ quy giống như búp bê Nga Matryoshka. Bạn mở một con búp bê lớn ra và thấy một con nhỏ hơn bên trong, mở tiếp lại thấy con nhỏ hơn nữa, cho đến khi gặp con búp bê nhỏ nhất không thể mở được nữa (đó chính là điểm dừng). Sau đó, bạn bắt đầu đóng từng con búp bê lại từ nhỏ đến lớn để hoàn thành trò chơi. Đệ quy cũng vậy, nó bóc tách vấn đề lớn thành những vấn đề nhỏ hơn cho đến khi giải quyết được phần lõi, rồi mới ghép lại thành đáp án hoàn chỉnh.",
      whenToUse: "Bạn nên sử dụng Đệ quy khi gặp các bài toán có bản chất lặp lại chính nó với quy mô nhỏ hơn, ví dụ như duyệt cây (Tree), đồ thị (Graph), các thuật toán sắp xếp nâng cao (Quick Sort, Merge Sort), hoặc giải quyết các bài toán toán học phức tạp như dãy Fibonacci, Tháp Hà Nội. Đệ quy giúp mã nguồn trở nên ngắn gọn, thanh lịch và dễ đọc hơn rất nhiều so với việc dùng vòng lặp thông thường.",
      commonMistakes: "1. Lỗi Stack Overflow: Quên viết điều kiện dừng hoặc điều kiện dừng không bao giờ đạt được, khiến hàm gọi lại chính nó vô tận cho đến khi cạn kiệt bộ nhớ.\n2. Không thay đổi tham số khi gọi đệ quy: Ví dụ gọi factorial(n) thay vì factorial(n-1), dẫn đến vòng lặp vô hạn.\n3. Lạm dụng đệ quy cho các bài toán quá đơn giản có thể giải bằng vòng lặp, gây lãng phí tài nguyên và làm chậm chương trình.\n4. Không tối ưu hóa đệ quy (như dùng Memoization) trong các bài toán có nhiều tính toán trùng lặp (ví dụ Fibonacci), khiến thời gian chạy tăng theo cấp số mũ.",
      quickTips: "Luôn luôn, luôn luôn viết 'Điểm dừng' (Base Case) đầu tiên khi bạn bắt đầu viết một hàm đệ quy! Hãy coi nó như chiếc phanh an toàn trước khi bạn nhấn ga. Nếu bạn cảm thấy khó hình dung quá trình đệ quy hoạt động, hãy lấy giấy bút ra và vẽ một 'Cây đệ quy' (Recursion Tree) với các giá trị nhỏ (như n=3) để theo dõi từng bước đi xuống và đi lên của hàm. Việc này sẽ giúp bạn 'giác ngộ' đệ quy một cách nhanh chóng và sâu sắc nhất!",
      steps: [
        { line: 4, explanation: "Kiểm tra điểm dừng: Nếu n <= 1, trả về 1 ngay lập tức." },
        { line: 5, explanation: "Bước đệ quy: Lấy n nhân với kết quả của hàm gọi lại chính nó với n-1." },
        { line: 9, explanation: "Gọi hàm factorial(5) từ hàm main để bắt đầu tính toán." }
      ]
    },
    quizzes: generateQuizzes("l3", "Đệ quy"),
    practices: generatePractices("l3", "Đệ quy")
  },
  {
    id: "l4",
    title: "Ngăn xếp (Stack)",
    category: "DATA STRUCTURES",
    content: {
      story: "Hãy tưởng tượng bạn đang làm việc trong một quán ăn bận rộn và nhiệm vụ của bạn là rửa bát. Khi những chiếc đĩa bẩn được mang vào, bạn chồng chúng lên nhau thành một cột cao. Chiếc đĩa cuối cùng được đặt lên đỉnh chồng đĩa sẽ là chiếc đĩa đầu tiên bạn lấy ra để rửa. Đây chính là nguyên lý hoạt động của Ngăn xếp (Stack) trong lập trình! Trong thế giới máy tính, Stack là một công cụ cực kỳ hữu ích để ghi nhớ các hành động theo thứ tự ngược lại, giúp chúng ta có thể quay lại bước trước đó một cách dễ dàng. Nó giống như một chiếc hộp hẹp mà bạn chỉ có thể lấy đồ vật ra từ phía trên cùng, tạo nên một quy trình làm việc cực kỳ ngăn nắp và khoa học.",
      concept: "Ngăn xếp (Stack) là một cấu trúc dữ liệu tuyến tính hoạt động theo nguyên tắc LIFO (Last In, First Out) - nghĩa là Vào sau cùng, Ra đầu tiên. Điều này có nghĩa là phần tử mới nhất được thêm vào sẽ là phần tử đầu tiên bị loại bỏ.",
      example: "stack<int> s;\ns.push(10); // Thêm 10 vào\ns.push(20); // Thêm 20 vào (giờ 20 ở trên cùng)\ncout << s.top(); // Xem phần tử trên cùng, kết quả: 20\ns.pop(); // Lấy 20 ra",
      idea: "Ý tưởng của Stack là tạo ra một cơ chế lưu trữ có thứ tự ưu tiên cho những gì mới nhất. Hãy nghĩ về nút Undo (Hoàn tác) trong các phần mềm soạn thảo văn bản như Word hay Photoshop: mỗi khi bạn thực hiện một thao tác, nó được đẩy vào một ngăn xếp bí mật. Khi bạn nhấn Ctrl+Z, máy tính sẽ lấy thao tác mới nhất từ đỉnh ngăn xếp ra để hủy bỏ nó. Stack giúp chúng ta quản lý lịch sử hành động một cách hoàn hảo, đảm bảo rằng chúng ta luôn có thể quay ngược thời gian theo đúng trình tự ngược lại với những gì đã xảy ra, mang lại sự an toàn và linh hoạt cho người sử dụng.",
      code: "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    stack<string> history;\n    string action;\n    \n    cout << \"Nhap cac hanh dong cua ban (nhap 'undo' de quay lai, 'exit' de thoat):\" << endl;\n    \n    while (true) {\n        cout << \"> \";\n        cin >> action;\n        \n        if (action == \"exit\") break;\n        \n        if (action == \"undo\") {\n            if (!history.empty()) {\n                cout << \"Da hoan tac: \" << history.top() << endl;\n                history.pop();\n            } else {\n                cout << \"Khong con gi de hoan tac!\" << endl;\n            }\n        } else {\n            history.push(action);\n            cout << \"Da thuc hien: \" << action << endl;\n        }\n        \n        if (!history.empty()) {\n            cout << \"Trang thai hien tai (dinh stack): \" << history.top() << endl;\n        }\n    }\n    \n    return 0;\n}",
      output: "Nhap cac hanh dong cua ban (nhap 'undo' de quay lai, 'exit' de thoat):\n> home\nDa thuc hien: home\nTrang thai hien tai (dinh stack): home\n> news\nDa thuc hien: news\nTrang thai hien tai (dinh stack): news\n> undo\nDa hoan tac: news\nTrang thai hien tai (dinh stack): home",
      explanation: "Trong C++, thư viện <stack> cung cấp các hàm quan trọng: push() để thêm phần tử vào đỉnh, pop() để xóa phần tử ở đỉnh, top() để xem giá trị phần tử ở đỉnh mà không xóa nó, và empty() để kiểm tra xem ngăn xếp có đang trống hay không. Việc sử dụng các hàm này giúp chúng ta thao tác với dữ liệu một cách nhất quán và an toàn, tránh việc can thiệp sai lệch vào cấu trúc của ngăn xếp. Hướng dẫn khai báo: stack<Kieu_du_lieu> ten_bien; Ví dụ: stack<int> s; hoặc stack<string> history;",
      simpleExplanation: "Stack giống như một ống đựng bóng tennis. Quả bóng nào bạn cho vào cuối cùng sẽ nằm ở trên cùng của ống, và đó cũng là quả bóng duy nhất bạn có thể lấy ra ngay lập tức. Nếu bạn muốn lấy quả bóng nằm ở đáy ống, bạn bắt buộc phải lấy tất cả những quả bóng nằm phía trên nó ra trước. Hình ảnh này giúp bạn ghi nhớ quy luật Vào sau - Ra trước một cách cực kỳ dễ dàng và sinh động, không bao giờ nhầm lẫn với các cấu trúc dữ liệu khác.",
      whenToUse: "Bạn nên sử dụng Stack khi cần quản lý dữ liệu theo thứ tự ngược lại, ví dụ như tính năng Undo/Redo, kiểm tra tính hợp lệ của các dấu ngoặc trong biểu thức toán học, hoặc chuyển đổi biểu thức từ dạng trung tố sang hậu tố. Stack cũng là xương sống của trình duyệt web khi quản lý nút Back, và là công cụ không thể thiếu để máy tính quản lý các lời gọi hàm (Function Calls) thông qua Call Stack.",
      commonMistakes: "1. Truy cập top() hoặc pop() khi stack đang trống, dẫn đến lỗi chương trình. Luôn dùng empty() để kiểm tra trước.\n2. Nhầm lẫn giữa Stack (LIFO) và Queue (FIFO).\n3. Quên include thư viện <stack>.",
      quickTips: "Hãy luôn kiểm tra !s.empty() trước khi gọi s.top() hoặc s.pop() để chương trình của bạn luôn chạy ổn định và không bị crash bất ngờ!",
      steps: [
        { line: 7, explanation: "Khai báo một stack chứa các chuỗi ký tự để lưu lịch sử." },
        { line: 18, explanation: "Kiểm tra nếu người dùng muốn hoàn tác (undo)." },
        { line: 19, explanation: "Kiểm tra stack có trống không trước khi lấy phần tử ở đỉnh." },
        { line: 21, explanation: "Loại bỏ phần tử trên cùng của stack." },
        { line: 26, explanation: "Thêm hành động mới vào đỉnh của stack." }
      ]
    },
    quizzes: generateQuizzes("l4", "Ngăn xếp"),
    practices: generatePractices("l4", "Ngăn xếp")
  },
  {
    id: "l7",
    title: "Sắp xếp nổi bọt (Bubble Sort)",
    category: "SORT",
    content: {
      story: "Hãy tưởng tượng một hàng binh lính đang đứng lộn xộn với các chiều cao khác nhau. Đội trưởng nghiêm khắc đưa ra một mệnh lệnh đơn giản: 'Hai người đứng cạnh nhau, nếu người bên trái cao hơn người bên phải, hãy đổi chỗ cho nhau ngay lập tức!'. Sau một lượt đi từ đầu đến cuối hàng, người cao nhất chắc chắn sẽ 'nổi' lên ở cuối hàng giống như một bong bóng khí nổi lên mặt nước. Quá trình này lặp lại cho đến khi cả hàng ngũ đều ngay ngắn.",
      concept: "Sắp xếp nổi bọt (Bubble Sort) là thuật toán sắp xếp đơn giản nhất. Nó hoạt động bằng cách lặp đi lặp lại việc đổi chỗ các phần tử kề nhau nếu chúng đứng sai thứ tự. Sau mỗi vòng lặp, phần tử lớn nhất còn lại sẽ được đưa về đúng vị trí cuối cùng của nó. Thuật toán tiếp tục cho đến khi không còn phép hoán đổi nào cần thực hiện, nghĩa là mảng đã được sắp xếp.",
      example: "Cho mảng [5, 1, 4, 2, 8].\nLượt 1: (5, 1) -> (1, 5). Mảng: [1, 5, 4, 2, 8]\n(5, 4) -> (4, 5). Mảng: [1, 4, 5, 2, 8]\n(5, 2) -> (2, 5). Mảng: [1, 4, 2, 5, 8]\n(5, 8) -> Giữ nguyên. Mảng: [1, 4, 2, 5, 8]\nSau lượt 1, số 8 đã về đúng chỗ.",
      idea: "Duyệt mảng nhiều lần. Trong mỗi lần duyệt, so sánh các cặp phần tử kề nhau. Nếu phần tử đứng trước lớn hơn phần tử đứng sau, ta hoán đổi chúng. Sau N-1 lần duyệt (hoặc khi không còn hoán đổi nào), mảng sẽ được sắp xếp hoàn toàn.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid bubbleSort(vector<int>& a) {\n    int n = a.size();\n    for (int i = 0; i < n - 1; i++) {\n        bool swapped = false;\n        for (int j = 0; j < n - i - 1; j++) {\n            if (a[j] > a[j + 1]) {\n                swap(a[j], a[j + 1]);\n                swapped = true;\n            }\n        }\n        if (!swapped) break;\n    }\n}\n\nint main() {\n    vector<int> a = {5, 1, 4, 2, 8};\n    bubbleSort(a);\n    for (int x : a) cout << x << \" \";\n    return 0;\n}",
      output: "1 2 4 5 8",
      explanation: "Thuật toán sử dụng hai vòng lặp lồng nhau. Vòng lặp ngoài đảm bảo ta thực hiện đủ số lượt. Vòng lặp trong thực hiện việc so sánh và hoán đổi. Biến 'swapped' là một kỹ thuật tối ưu: nếu trong một lượt duyệt không có bất kỳ sự hoán đổi nào, mảng đã được sắp xếp và ta có thể dừng lại ngay lập tức.",
      simpleExplanation: "Giống như các bong bóng khí trong nước, các số lớn hơn sẽ từ từ 'nổi' lên phía cuối mảng sau mỗi lượt kiểm tra.",
      whenToUse: "Dùng cho mảng có kích thước nhỏ hoặc khi mảng đã gần như được sắp xếp. Đây chủ yếu là thuật toán dùng để giảng dạy các khái niệm cơ bản về sắp xếp.",
      commonMistakes: "1. Quên điều kiện dừng của vòng lặp trong (n - i - 1).\n2. Không sử dụng biến tối ưu 'swapped' dẫn đến lãng phí thời gian.\n3. Nhầm lẫn giữa sắp xếp tăng dần và giảm dần.",
      quickTips: "Hãy luôn sử dụng biến 'swapped' để thuật toán chạy nhanh hơn trong trường hợp mảng đã sắp xếp xong sớm!",
      steps: [
        { line: 7, explanation: "Lặp qua n-1 lượt để đảm bảo tất cả phần tử về đúng chỗ." },
        { line: 9, explanation: "Biến swapped giúp kiểm tra xem mảng đã sắp xếp xong chưa." },
        { line: 10, explanation: "So sánh các cặp phần tử kề nhau trong phần chưa sắp xếp." },
        { line: 12, explanation: "Hoán đổi nếu phần tử trước lớn hơn phần tử sau." }
      ]
    },
    quizzes: generateQuizzes("l7", "Bubble Sort"),
    practices: generatePractices("l7", "Bubble Sort")
  },
  {
    id: "l17",
    title: "Tìm kiếm nhị phân (Binary Search)",
    category: "SEARCH",
    content: {
      story: "Hãy tưởng tượng bạn đang tìm một từ trong một cuốn từ điển dày cộp. Thay vì lật từng trang một từ đầu đến cuối (việc này sẽ mất rất nhiều thời gian và công sức), bạn quyết định mở ngay giữa cuốn sách ở trang 500. Nếu từ bạn tìm nằm sau trang 500, bạn có thể tự tin bỏ qua hoàn toàn 500 trang đầu tiên và chỉ tập trung tìm trong 500 trang còn lại. Bạn lại tiếp tục mở giữa phần còn lại đó (trang 750)... Cứ thế, chỉ sau vài lần lật, bạn đã tìm thấy từ đó một cách cực kỳ nhanh chóng! Đó chính là sức mạnh kỳ diệu của thuật toán 'Tìm kiếm nhị phân', giúp biến những công việc tìm kiếm khổng lồ trở nên đơn giản và hiệu quả hơn bao giờ hết.",
      concept: "Tìm kiếm nhị phân (Binary Search) là một thuật toán tìm kiếm đỉnh cao, hoạt động dựa trên nguyên lý 'chia để trị' trên một danh sách đã được sắp xếp theo thứ tự. Thay vì kiểm tra từng phần tử một cách tuần tự, thuật toán này liên tục chia đôi phạm vi tìm kiếm sau mỗi bước kiểm tra. Bằng cách so sánh giá trị cần tìm với phần tử nằm ở chính giữa, chúng ta có thể loại bỏ ngay lập tức một nửa số lượng phần tử không phù hợp. Điều này giúp tốc độ tìm kiếm tăng lên theo hàm logarit, nghĩa là ngay cả khi dữ liệu tăng lên gấp đôi, chúng ta cũng chỉ cần thêm đúng một bước kiểm tra duy nhất để tìm ra kết quả.",
      example: "Tìm số 7 trong dãy đã sắp xếp [1, 3, 5, 7, 9, 11, 13].\nBước 1: Điểm giữa là 7. Thấy ngay mục tiêu!\nChỉ mất đúng 1 bước thay vì phải mất 4 bước nếu tìm kiếm tuần tự từ đầu dãy.",
      idea: "Ý tưởng cốt lõi của Tìm kiếm nhị phân là tận dụng tối đa tính trật tự của dữ liệu để thu hẹp phạm vi tìm kiếm một cách nhanh nhất. Hãy coi nó như việc bạn đang thu hẹp vòng vây để bắt một mục tiêu: sau mỗi câu hỏi 'Mục tiêu nằm bên trái hay bên phải?', vòng vây của bạn sẽ nhỏ đi một nửa. Thuật toán này biến những bài toán tìm kiếm trong hàng tỷ dữ liệu thành những tác vụ chỉ mất khoảng 30 bước kiểm tra, giúp máy tính xử lý thông tin với tốc độ ánh sáng, mang lại hiệu suất vượt trội cho các ứng dụng tìm kiếm hiện đại ngày nay.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> numbers = {10, 20, 30, 40, 50, 60, 70};\n    int target = 60;\n    int left = 0, right = numbers.size() - 1;\n    \n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (numbers[mid] == target) {\n            cout << \"Tìm thấy tại vị trí: \" << mid << endl;\n            return 0;\n        }\n        if (numbers[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    cout << \"Không tìm thấy!\" << endl;\n    return 0;\n}",
      output: "Tìm thấy tại vị trí: 5",
      explanation: "Thuật toán sử dụng hai 'người gác cổng' là 'left' và 'right' để giới hạn phạm vi tìm kiếm hiện tại. Tại mỗi bước, chúng ta tính toán vị trí 'mid' nằm chính giữa hai người gác cổng này. Nếu giá trị tại 'mid' chính là mục tiêu, chúng ta kết thúc thành công. Nếu giá trị tại 'mid' nhỏ hơn mục tiêu, điều đó có nghĩa là mục tiêu chắc chắn nằm ở nửa bên phải, vì vậy chúng ta dời người gác cổng 'left' đến vị trí 'mid + 1'. Ngược lại, nếu giá trị tại 'mid' lớn hơn mục tiêu, chúng ta dời người gác cổng 'right' đến vị trí 'mid - 1'. Quá trình này lặp lại cho đến khi tìm thấy mục tiêu hoặc khi hai người gác cổng vượt qua nhau, báo hiệu rằng mục tiêu không tồn tại trong dãy.",
      simpleExplanation: "Tìm kiếm nhị phân giống như trò chơi đoán số thông minh: 'Tôi đang nghĩ một số từ 1 đến 100'. Nếu bạn đoán 50 và tôi nói 'Lớn hơn', bạn sẽ biết ngay số đó nằm từ 51 đến 100. Tiếp theo bạn đoán 75, tôi nói 'Nhỏ hơn', bạn thu hẹp lại từ 51 đến 74. Bằng cách luôn đoán ở chính giữa phạm vi còn lại, bạn sẽ tìm ra con số bí ẩn cực kỳ nhanh chóng, thường chỉ sau tối đa 7 lần đoán. Đó chính là cách máy tính 'suy nghĩ' khi thực hiện tìm kiếm nhị phân để tiết kiệm thời gian và năng lượng nhất có thể.",
      whenToUse: "BẮT BUỘC dùng khi bạn cần tìm kiếm trên một tập dữ liệu lớn đã được sắp xếp. Nếu dữ liệu chưa sắp xếp, bạn phải sắp xếp nó trước khi dùng thuật toán này.",
      commonMistakes: "1. Quên sắp xếp mảng trước khi tìm kiếm.\n2. Lỗi tràn số khi tính 'mid = (left + right) / 2' with left, right rất lớn. Hãy dùng 'left + (right - left) / 2'.",
      quickTips: "Độ phức tạp của nó là O(log N). Với 1 tỷ phần tử, bạn chỉ mất tối đa khoảng 30 lần đoán để tìm ra kết quả!",
      steps: [
        { line: 10, explanation: "Khởi tạo phạm vi tìm kiếm từ đầu đến cuối mảng." },
        { line: 13, explanation: "Vòng lặp chạy chừng nào phạm vi vẫn còn hợp lệ." },
        { line: 14, explanation: "Tính toán vị trí ở chính giữa phạm vi hiện tại." },
        { line: 16, explanation: "Nếu trúng mục tiêu, lưu lại vị trí và thoát." },
        { line: 20, explanation: "Nếu mục tiêu lớn hơn, thu hẹp phạm vi sang nửa bên phải." }
      ]
    },
    quizzes: generateQuizzes("l17", "Binary Search"),
    practices: generatePractices("l17", "Binary Search")
  },
  {
    id: "l8",
    title: "Sắp xếp chọn (Selection Sort)",
    category: "SORT",
    content: {
      story: "Hãy tưởng tượng bạn có một bộ bài Tây đang bị xáo trộn lộn xộn trên mặt bàn. Bạn quét mắt qua toàn bộ bộ bài để tìm ra lá bài có giá trị nhỏ nhất, sau đó bạn đổi chỗ nó với lá bài đang nằm ở vị trí đầu tiên. Tiếp theo, bạn lại quét mắt qua phần còn lại của bộ bài (trừ lá đầu tiên đã xong) để tìm lá bài nhỏ thứ hai, và đổi chỗ nó với lá bài ở vị trí thứ hai... Cứ tiếp tục như vậy cho đến lá bài cuối cùng, toàn bộ bộ bài của bạn sẽ được sắp xếp ngăn nắp từ nhỏ đến lớn. Bạn luôn chủ động 'chọn' ra phần tử tốt nhất trong số những gì còn lại để đưa về đúng vị trí của nó, đó chính là tinh thần của thuật toán Sắp xếp chọn.",
      concept: "Sắp xếp chọn (Selection Sort) là một thuật toán sắp xếp trực quan, hoạt động bằng cách chia mảng thành hai phần riêng biệt: phần đã được sắp xếp nằm ở bên trái và phần chưa được sắp xếp nằm ở bên phải. Ở mỗi bước thực hiện, thuật toán sẽ tìm kiếm phần tử nhỏ nhất (hoặc lớn nhất) trong phần chưa được sắp xếp và thực hiện một phép hoán đổi duy nhất để đưa nó về vị trí đầu tiên của phần đó. Quá trình này giúp chúng ta dần dần xây dựng nên một dãy số hoàn chỉnh theo đúng thứ tự mong muốn. Đây là thuật toán cực kỳ ổn định về mặt số lượng phép hoán đổi, giúp giảm thiểu việc ghi dữ liệu vào bộ nhớ máy tính.",
      example: "Dãy số ban đầu: [5, 1, 4, 2].\nBước 1: Tìm thấy số 1 là nhỏ nhất, đổi chỗ nó với số 5 ở đầu dãy -> [1, 5, 4, 2].\nBước 2: Tìm thấy số 2 là nhỏ nhất trong phần còn lại [5, 4, 2], đổi chỗ nó với số 5 -> [1, 2, 4, 5].\nKết quả: Mảng đã được sắp xếp xong chỉ sau vài bước chọn lọc!",
      idea: "Ý tưởng cốt lõi của Selection Sort là mỗi lượt duyệt, chúng ta sẽ 'chốt' được một vị trí chính xác tuyệt đối bắt đầu từ đầu mảng. Thay vì hoán đổi liên tục như Bubble Sort, chúng ta chỉ ghi nhớ vị trí của phần tử tốt nhất và chỉ thực hiện hoán đổi một lần duy nhất khi đã duyệt hết phần còn lại. Điều này giúp thuật toán trở nên 'điềm tĩnh' và hiệu quả hơn trong những trường hợp mà việc di chuyển dữ liệu tốn nhiều chi phí hơn việc so sánh dữ liệu. Qua mỗi vòng lặp, danh sách các phần tử cần xem xét sẽ ngắn lại, giúp chúng ta tiến gần hơn đến kết quả cuối cùng một cách có hệ thống.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid selectionSort(vector<int>& a) {\n    int n = a.size();\n    for (int i = 0; i < n - 1; i++) {\n        int min_idx = i;\n        for (int j = i + 1; j < n; j++) {\n            if (a[j] < a[min_idx]) {\n                min_idx = j;\n            }\n        }\n        swap(a[i], a[min_idx]);\n    }\n}\n\nint main() {\n    vector<int> a = {64, 25, 12, 22, 11};\n    selectionSort(a);\n    cout << \"Mảng sau khi sắp xếp chọn: \";\n    for(int x : a) cout << x << \" \";\n    return 0;\n}",
      output: "Mảng sau khi sắp xếp chọn: 11 12 22 25 64",
      explanation: "Trong Selection Sort, vòng lặp ngoài (biến i) xác định vị trí hiện tại mà chúng ta đang muốn tìm phần tử nhỏ nhất để đặt vào. Vòng lặp trong (biến j) sẽ bắt đầu từ i+1 và chạy đến cuối mảng để tìm ra chỉ số của phần tử nhỏ nhất thực sự trong đoạn chưa sắp xếp. Biến 'min_idx' đóng vai trò như một mẩu giấy ghi chú để lưu lại vị trí tốt nhất mà chúng ta tìm thấy. Sau khi vòng lặp trong kết thúc, chúng ta mới thực hiện lệnh 'swap' để đưa phần tử tại 'min_idx' về vị trí 'i'. Cách làm này đảm bảo rằng mỗi vị trí trong mảng chỉ bị thay đổi giá trị tối đa một lần duy nhất trong suốt quá trình sắp xếp.",
      simpleExplanation: "Selection Sort giống như việc bạn đi siêu thị và muốn mua những món đồ rẻ nhất để tiết kiệm tiền. Bạn đi dọc kệ hàng, nhìn khắp lượt tất cả các món đồ và chọn ra món có giá rẻ nhất bỏ vào giỏ hàng đầu tiên. Sau đó, bạn lại tiếp tục nhìn những món đồ còn lại trên kệ, chọn món rẻ nhất tiếp theo và bỏ vào giỏ hàng thứ hai. Bạn cứ lặp lại quy trình 'nhìn - chọn - bỏ vào giỏ' như vậy cho đến khi mua đủ những thứ mình cần. Kết quả là trong giỏ hàng của bạn, các món đồ đã được sắp xếp một cách ngăn nắp theo giá tiền từ rẻ nhất đến đắt nhất mà không cần phải xáo trộn quá nhiều lần.",
      whenToUse: "Bạn nên sử dụng Selection Sort khi bộ nhớ máy tính bị hạn chế và bạn muốn giảm thiểu tối đa số lần ghi dữ liệu (vì nó thực hiện ít phép hoán đổi nhất so với các thuật toán có cùng độ phức tạp O(N^2)). Thuật toán này cũng rất hữu ích khi việc so sánh các phần tử diễn ra nhanh chóng nhưng việc di chuyển chúng lại tốn nhiều thời gian hoặc năng lượng. Ngoài ra, đây là một thuật toán tuyệt vời để giảng dạy về tư duy tìm kiếm tối ưu và quản lý chỉ số trong mảng, giúp học viên hiểu rõ hơn về cách thức hoạt động của các cấu trúc dữ liệu cơ bản trước khi tiến tới những thuật toán phức tạp hơn.",
      commonMistakes: "1. Quên không cập nhật biến 'min_idx' khi tìm thấy một phần tử nhỏ hơn trong vòng lặp trong.\n2. Thực hiện phép hoán đổi (swap) bên trong vòng lặp tìm kiếm thay vì đợi đến khi tìm xong, làm mất đi ưu thế về số lần hoán đổi của thuật toán.\n3. Nhầm lẫn giữa giá trị của phần tử (a[j]) và chỉ số của phần tử (j) khi cập nhật 'min_idx'.\n4. Lỗi 'Off-by-one' khiến vòng lặp bỏ sót phần tử cuối cùng hoặc truy cập ngoài phạm vi mảng.\n5. Sử dụng sai điều kiện so sánh khiến mảng bị sắp xếp theo thứ tự ngược lại với mong muốn ban đầu.",
      quickTips: "Hãy luôn nhớ: Selection Sort là thuật toán 'chọn người giỏi nhất'! Dù mảng của bạn đã được sắp xếp hoàn hảo hay đang cực kỳ lộn xộn, thuật toán này vẫn luôn kiên trì thực hiện đủ các bước so sánh với độ phức tạp O(N^2). Nó không có khả năng 'thông minh' để dừng sớm như Bubble Sort, nhưng bù lại nó cực kỳ ổn định và đáng tin cậy trong việc quản lý số lần thay đổi dữ liệu. Một mẹo nhỏ là hãy luôn in ra trạng thái của mảng sau mỗi bước hoán đổi để bạn có thể thấy rõ quá trình từng phần tử nhỏ nhất được đưa về đầu mảng như thế nào nhé!",
      steps: [
        { line: 7, explanation: "Duyệt qua từng vị trí trong mảng để đặt phần tử đúng vào đó." },
        { line: 8, explanation: "Giả sử phần tử hiện tại là nhỏ nhất." },
        { line: 9, explanation: "Tìm xem có phần tử nào nhỏ hơn nữa không trong phần còn lại." },
        { line: 13, explanation: "Đưa phần tử nhỏ nhất tìm được về vị trí hiện tại." }
      ],
      examplePractice: {
        id: "l8_ex",
        title: "Thực hành Selection Sort",
        difficulty: "Easy",
        description: "Cài đặt thuật toán Selection Sort để sắp xếp mảng tăng dần.",
        template: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Code của bạn\n    for(int i=0; i<n; i++) cout << a[i] << \" \";\n    return 0;\n}",
        testCases: [
          { input: "5\n5 1 4 2 8", expectedOutput: "1 2 4 5 8" }
        ]
      }
    },
    quizzes: generateQuizzes("l8", "Selection Sort"),
    practices: generatePractices("l8", "Selection Sort")
  },
  {
    id: "l10",
    title: "Mảng cộng dồn (Prefix Sum)",
    category: "PREFIX SUM",
    content: {
      story: "Ngày xửa ngày xưa, có một vị vua muốn biết tổng số lương thực thu được từ ngày thứ L đến ngày thứ R trong kho của mình. Nếu mỗi lần vua hỏi, quân lính lại phải chạy vào kho và cộng dồn từng bao lúa của từng ngày một thì sẽ mất rất nhiều thời gian và làm vua nổi giận. Vì vậy, một người lính thông minh đã nghĩ ra cách tính sẵn: Ngày 1 thu được bao nhiêu, từ ngày 1 đến ngày 2 thu được tổng cộng bao nhiêu, từ ngày 1 đến ngày 3 thu được bao nhiêu... Cứ như vậy, họ có một danh sách tổng tích lũy. Khi vua hỏi về bất kỳ đoạn thời gian [L, R] nào, quân lính chỉ cần lấy (Tổng tích lũy đến ngày R) trừ đi (Tổng tích lũy đến ngày L-1). Kết quả hiện ra ngay lập tức trong sự ngỡ ngàng của nhà vua và quần thần.",
      concept: "Mảng cộng dồn (Prefix Sum) là một kỹ thuật tiền xử lý mảng để có thể tính tổng của bất kỳ đoạn con [L, R] nào trong thời gian hằng số O(1). Ý tưởng là tạo ra một mảng mới P, trong đó P[i] lưu trữ tổng của tất cả các phần tử từ đầu mảng đến vị trí i. Nhờ đó, tổng các phần tử từ chỉ số L đến R có thể được tính nhanh chóng bằng công thức: P[R] - P[L-1]. Đây là một kỹ thuật cực kỳ mạnh mẽ và thường xuyên xuất hiện trong các bài toán tối ưu hóa truy vấn trên mảng.",
      example: "Cho mảng A = [1, 2, 3, 4, 5].\nMảng Prefix Sum P sẽ là:\nP[0] = 1\nP[1] = 1 + 2 = 3\nP[2] = 3 + 3 = 6\nP[3] = 6 + 4 = 10\nP[4] = 10 + 5 = 15\n\nNếu muốn tính tổng từ A[1] đến A[3] (tức là 2+3+4=9):\nKết quả = P[3] - P[0] = 10 - 1 = 9.",
      idea: "Xây dựng mảng cộng dồn P bằng cách duyệt qua mảng gốc một lần duy nhất. Với mỗi phần tử tại vị trí i, giá trị P[i] sẽ bằng giá trị tại vị trí i-1 cộng với giá trị của phần tử hiện tại trong mảng gốc. Sau khi có mảng P, mọi truy vấn tính tổng đoạn đều được thực hiện chỉ bằng một phép trừ đơn giản, giúp tiết kiệm thời gian đáng kể khi có nhiều truy vấn.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> a = {1, 2, 3, 4, 5};\n    int n = a.size();\n    vector<int> p(n + 1, 0);\n    \n    // Xây dựng mảng Prefix Sum (dùng 1-based index cho dễ tính toán)\n    for (int i = 1; i <= n; i++) {\n        p[i] = p[i-1] + a[i-1];\n    }\n    \n    // Truy vấn tổng đoạn [1, 3] (tương ứng chỉ số 0 đến 2 trong mảng a)\n    int L = 1, R = 3;\n    cout << \"Tổng đoạn [\" << L << \", \" << R << \"] là: \" << p[R] - p[L-1] << endl;\n    \n    return 0;\n}",
      output: "Tổng đoạn [1, 3] là: 6",
      explanation: "Trong đoạn mã trên, chúng ta sử dụng một mảng `p` có kích thước `n+1` để lưu trữ các giá trị cộng dồn. Việc sử dụng chỉ số bắt đầu từ 1 giúp công thức `p[R] - p[L-1]` hoạt động trơn tru ngay cả khi `L=1` (vì `p[0]=0`). Vòng lặp đầu tiên xây dựng mảng `p` mất thời gian O(N). Sau đó, mỗi truy vấn tính tổng đoạn chỉ mất O(1). Đây là sự đánh đổi tuyệt vời giữa bộ nhớ và thời gian xử lý.",
      simpleExplanation: "Hãy tưởng tượng bạn đang đi bộ trên một con đường và đánh dấu tổng quãng đường đã đi được tại mỗi cột mốc. Nếu bạn muốn biết mình đã đi được bao nhiêu mét từ cột mốc thứ 2 đến cột mốc thứ 5, bạn chỉ cần lấy con số ghi tại cột mốc thứ 5 trừ đi con số ghi tại cột mốc thứ 1. Bạn không cần phải đo lại từng mét giữa hai cột mốc đó nữa!",
      whenToUse: "Kỹ thuật này cực kỳ hữu ích khi bạn có một mảng tĩnh (không thay đổi giá trị) và cần thực hiện rất nhiều truy vấn tính tổng đoạn. Nó cũng là nền tảng cho nhiều kỹ thuật nâng cao hơn như mảng cộng dồn 2 chiều (để tính tổng các hình chữ nhật con trong một ma trận) hoặc kết hợp với kỹ thuật mảng hiệu (Difference Array) để cập nhật đoạn con một cách hiệu quả.",
      commonMistakes: "1. Lỗi 'Off-by-one': Đây là lỗi phổ biến nhất khi bạn xác định sai chỉ số L và R trong mảng cộng dồn, dẫn đến kết quả bị thừa hoặc thiếu một phần tử.\n2. Quên khởi tạo p[0] = 0: Điều này khiến việc tính tổng các đoạn bắt đầu từ đầu mảng bị sai lệch hoặc gây ra lỗi truy cập bộ nhớ.\n3. Tràn số (Overflow): Tổng của nhiều số nguyên lớn có thể vượt quá giới hạn của kiểu 'int', vì vậy hãy luôn ưu tiên sử dụng kiểu 'long long' cho mảng Prefix Sum.\n4. Sử dụng Prefix Sum cho mảng hay thay đổi: Nếu mảng gốc bị cập nhật giá trị liên tục, việc xây dựng lại mảng Prefix Sum sẽ rất tốn kém, lúc đó bạn nên dùng Segment Tree hoặc Fenwick Tree.",
      quickTips: "Một mẹo nhỏ để ghi nhớ công thức: Tổng đoạn từ phần tử thứ i đến thứ j (theo chỉ số 1) luôn là P[j] - P[i-1]. Nếu bạn dùng mảng Prefix Sum bắt đầu từ chỉ số 1, việc lập trình sẽ trở nên cực kỳ trong sáng và ít sai sót hơn. Hãy luôn kiểm tra kỹ giới hạn của dữ liệu để chọn kiểu dữ liệu phù hợp cho mảng cộng dồn, tránh những lỗi tràn số đáng tiếc làm hỏng cả bài toán của bạn nhé!",
      steps: [
        { line: 8, explanation: "Khởi tạo mảng p với n+1 phần tử để xử lý lề dễ dàng." },
        { line: 11, explanation: "Tính tổng tích lũy: phần tử hiện tại bằng tổng trước đó cộng giá trị mới." },
        { line: 16, explanation: "Công thức thần thánh: Tổng [L, R] = P[R+1] - P[L]." }
      ],
      examplePractice: {
        id: "l10_ex",
        title: "Thực hành Prefix Sum",
        difficulty: "Easy",
        description: "Cho mảng A, tính mảng Prefix Sum P.",
        template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Code của bạn\n    return 0;\n}",
        testCases: [
          { input: "4\n1 2 3 4", expectedOutput: "1 3 6 10" }
        ]
      }
    },
    quizzes: generateQuizzes("l10", "Prefix Sum"),
    practices: generatePractices("l10", "Prefix Sum")
  },
  {
    id: "l11",
    title: "Đếm tần suất (Frequency Counting)",
    category: "FREQUENCY",
    content: {
      story: "Trong một thư viện khổng lồ với hàng ngàn cuốn sách, người thủ thư muốn biết chính xác mỗi cuốn sách xuất hiện bao nhiêu lần trên kệ. Thay vì phải cầm bút ghi tên từng cuốn một cách chậm chạp, người thủ thư thông minh đã chuẩn bị một dãy các ngăn kéo được đánh số thứ tự từ 1 đến 100. Mỗi khi nhìn thấy một cuốn sách có mã số là X, người thủ thư chỉ việc đi tới ngăn kéo số X và bỏ vào đó một mẩu giấy nhỏ. Đến cuối ngày, thay vì phải lục tìm trong danh sách dài dằng dặc, người thủ thư chỉ cần mở từng ngăn kéo và đếm số mẩu giấy bên trong là biết ngay cuốn sách đó xuất hiện bao nhiêu lần. Cách làm này cực kỳ nhanh chóng và không bao giờ bị nhầm lẫn!",
      concept: "Đếm tần suất (Frequency Counting) là một kỹ thuật sử dụng một mảng phụ (thường được gọi là mảng đánh dấu hoặc mảng đếm) để lưu trữ số lần xuất hiện của các giá trị trong mảng gốc. Thay vì phải sử dụng các vòng lặp lồng nhau để đếm từng phần tử (mất thời gian O(N^2)), kỹ thuật này cho phép chúng ta thống kê toàn bộ mảng chỉ trong một lượt duyệt duy nhất (thời gian O(N)). Đây là một trong những ứng dụng kinh điển của việc đánh đổi không gian bộ nhớ để lấy tốc độ xử lý, giúp chương trình của bạn hoạt động cực kỳ hiệu quả khi xử lý các tập dữ liệu có các giá trị nằm trong một phạm vi giới hạn nhất định.",
      example: "Giả sử bạn có mảng A = [1, 2, 1, 3, 2].\nTa chuẩn bị mảng đếm C ban đầu toàn số 0.\nDuyệt qua A: Gặp số 1 -> C[1]=1. Gặp số 2 -> C[2]=1. Gặp số 1 lần nữa -> C[1]=2. Gặp số 3 -> C[3]=1. Gặp số 2 lần nữa -> C[2]=2.\nKết quả cuối cùng: C[1]=2, C[2]=2, C[3]=1. Vậy số 1 và số 2 xuất hiện 2 lần, số 3 xuất hiện 1 lần.",
      idea: "Ý tưởng then chốt của kỹ thuật này là sử dụng chính giá trị của phần tử trong mảng gốc làm chỉ số (index) cho mảng đếm. Điều này biến việc tìm kiếm và cập nhật số lần xuất hiện trở thành một phép truy cập mảng trực tiếp, chỉ mất thời gian O(1). Hãy tưởng tượng mỗi giá trị là một 'địa chỉ' duy nhất, và mảng đếm là một dãy các ngôi nhà tại các địa chỉ đó. Mỗi khi một giá trị xuất hiện, chúng ta chỉ việc gõ cửa ngôi nhà tương ứng và tăng số người bên trong lên một. Đây là cách tiếp cận cực kỳ thông minh để quản lý dữ liệu một cách có hệ thống.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> a = {1, 2, 1, 3, 2, 1, 5, 5};\n    // Giả sử các số trong mảng nằm trong khoảng [0, 100]\n    int count[101] = {0};\n    \n    for (int x : a) {\n        count[x]++; // Tăng số lần xuất hiện của giá trị x\n    }\n    \n    cout << \"Thống kê tần suất xuất hiện:\" << endl;\n    for (int i = 0; i <= 100; i++) {\n        if (count[i] > 0) {\n            cout << \"- Số \" << i << \" xuất hiện \" << count[i] << \" lần.\" << endl;\n        }\n    }\n    \n    return 0;\n}",
      output: "Thống kê tần suất xuất hiện:\n- Số 1 xuất hiện 3 lần.\n- Số 2 xuất hiện 2 lần.\n- Số 3 xuất hiện 1 lần.\n- Số 5 xuất hiện 2 lần.",
      explanation: "Trong chương trình này, mảng 'count' được khởi tạo với tất cả các phần tử bằng 0 bằng cú pháp {0}. Khi chúng ta duyệt qua mảng gốc 'a', mỗi giá trị 'x' sẽ được dùng làm chỉ số để thực hiện lệnh 'count[x]++'. Lệnh này có nghĩa là: 'Hãy đi đến ngăn kéo số x và cộng thêm 1 vào giá trị hiện có ở đó'. Sau khi kết thúc vòng lặp, mảng 'count' sẽ chứa toàn bộ thông tin về tần suất của các số. Cuối cùng, chúng ta chỉ cần duyệt qua mảng 'count', nếu thấy vị trí nào có giá trị lớn hơn 0 thì đó chính là số đã xuất hiện trong mảng gốc, và giá trị tại đó chính là số lần nó xuất hiện.",
      simpleExplanation: "Kỹ thuật đếm tần suất giống hệt như việc bạn đang tổ chức một cuộc bầu cử lớp trưởng. Mỗi ứng cử viên sẽ có một chiếc hòm phiếu riêng mang tên của mình. Mỗi khi một bạn học sinh bỏ một lá phiếu bầu cho ứng cử viên nào, bạn chỉ việc bỏ lá phiếu đó vào đúng chiếc hòm mang tên người đó. Sau khi tất cả các bạn đã bỏ phiếu xong, bạn chỉ cần đếm số lượng lá phiếu trong từng chiếc hòm là sẽ biết ngay mỗi ứng cử viên được bao nhiêu phiếu bầu. Bạn không cần phải đọc lại từng lá phiếu từ đầu đến cuối nhiều lần, giúp việc kiểm phiếu trở nên cực kỳ nhanh chóng và minh bạch.",
      whenToUse: "Bạn nên sử dụng kỹ thuật này khi cần đếm số lần xuất hiện của các phần tử, tìm phần tử xuất hiện nhiều nhất (Mode), hoặc kiểm tra xem một giá trị có tồn tại trong mảng hay không mà không muốn mất thời gian tìm kiếm. Điều kiện lý tưởng để áp dụng là khi các giá trị trong mảng gốc là các số nguyên không âm và nằm trong một phạm vi nhỏ (ví dụ từ 0 đến 10^6). Ngoài ra, nó cũng là bước chuẩn bị quan trọng cho các thuật toán sắp xếp tốc độ cao như Counting Sort hoặc dùng để giải quyết các bài toán về chuỗi ký tự (đếm số lần xuất hiện của các chữ cái từ 'a' đến 'z').",
      commonMistakes: "1. Sử dụng mảng đếm quá nhỏ: Nếu mảng gốc có giá trị 1000 nhưng mảng đếm chỉ có kích thước 100, chương trình sẽ bị lỗi truy cập bộ nhớ nghiêm trọng.\n2. Quên khởi tạo mảng đếm bằng 0: Các giá trị rác trong bộ nhớ sẽ làm kết quả đếm của bạn bị sai lệch hoàn toàn.\n3. Giá trị âm hoặc quá lớn: Mảng thông thường không thể dùng số âm làm chỉ số, và cũng không thể khai báo mảng quá lớn (ví dụ 10^9). Trong trường hợp này, bạn phải dùng 'std::map' hoặc 'std::unordered_map'.\n4. Nhầm lẫn giữa giá trị phần tử và tần suất: Luôn nhớ rằng chỉ số là 'giá trị', còn giá trị tại chỉ số đó là 'tần suất'.",
      quickTips: "Để an toàn, hãy luôn khai báo mảng đếm có kích thước lớn hơn giá trị lớn nhất có thể của mảng gốc một vài đơn vị (ví dụ `int count[MAX_VAL + 5]`). Nếu bạn cần đếm các ký tự trong chuỗi, hãy nhớ rằng các ký tự thực chất là các số nguyên (mã ASCII), vì vậy bạn có thể dùng `count[s[i]]++` một cách bình thường. Một mẹo nhỏ khác là hãy dùng `std::unordered_map` nếu bạn không biết trước phạm vi của các giá trị, nó sẽ giúp bạn đếm tần suất một cách linh hoạt mà vẫn giữ được tốc độ xử lý rất nhanh!",
      steps: [
        { line: 8, explanation: "Khởi tạo mảng đếm với kích thước đủ lớn và tất cả bằng 0." },
        { line: 11, explanation: "Dùng giá trị x làm chỉ số để tăng biến đếm tương ứng." },
        { line: 15, explanation: "Chỉ in ra những giá trị thực sự có xuất hiện (count > 0)." }
      ],
      examplePractice: {
        id: "l11_ex",
        title: "Thực hành Đếm tần suất",
        difficulty: "Easy",
        description: "Cho mảng A gồm n số nguyên (1 <= A[i] <= 100). Đếm số lần xuất hiện của số X.",
        template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, x; cin >> n >> x;\n    vector<int> a(n);\n    for(int i=0; i<n; i++) cin >> a[i];\n    // Code của bạn\n    return 0;\n}",
        testCases: [
          { input: "5 1\n1 2 1 3 2", expectedOutput: "2" }
        ]
      }
    },
    quizzes: generateQuizzes("l11", "Frequency Counting"),
    practices: generatePractices("l11", "Frequency Counting")
  },
  {
    id: "l12",
    title: "Duyệt theo chiều sâu (DFS)",
    category: "GRAPH",
    content: {
      story: "Hãy tưởng tượng bạn đang lạc vào một mê cung tối tăm và rộng lớn. Để tìm lối thoát, bạn quyết định sử dụng một chiến thuật mạo hiểm: 'Mình sẽ cứ đi thẳng về phía trước, rẽ vào ngách đầu tiên mình thấy và đi sâu mãi cho đến khi gặp ngõ cụt. Chỉ khi không còn đường nào để đi tiếp, mình mới quay lại ngã rẽ gần nhất để thử một con đường khác'. Chiến thuật này giúp bạn khám phá hết một nhánh của mê cung trước khi chuyển sang nhánh khác, đảm bảo không bỏ sót bất kỳ ngóc ngách nào. Đây chính là cách mà thuật toán Tìm kiếm theo chiều sâu (DFS) vận hành để chinh phục những đồ thị phức tạp nhất.",
      concept: "Duyệt theo chiều sâu (Depth First Search - DFS) là một thuật toán nền tảng để duyệt hoặc tìm kiếm trên các cấu trúc dữ liệu dạng cây hoặc đồ thị. Đặc điểm cốt lõi của DFS là nó ưu tiên khám phá sâu nhất có thể dọc theo mỗi nhánh trước khi thực hiện thao tác quay lui (backtrack). Thuật toán này bắt đầu từ một đỉnh nguồn và đi theo một con đường cho đến khi không thể đi tiếp được nữa, sau đó nó quay lại đỉnh gần nhất vẫn còn những hàng xóm chưa được thăm. DFS cực kỳ hữu ích trong việc xác định cấu trúc của đồ thị, tìm kiếm các thành phần liên thông, hoặc giải quyết các bài toán yêu cầu duyệt qua tất cả các khả năng có thể xảy ra.",
      example: "Hãy nghĩ về việc duyệt một cây gia phả: Bạn bắt đầu tìm hiểu về cụ nội, sau đó đến ông nội, rồi đến bố, rồi đến chính bạn, và cuối cùng là con của bạn. Bạn đi hết toàn bộ dòng dõi trực hệ của mình trước khi quay lại để tìm hiểu về các anh em của ông nội hoặc các bác của mình. Cách tiếp cận 'đi hết một dòng rồi mới sang dòng khác' này chính là minh họa sống động nhất cho thuật toán DFS trong đời sống thực tế.",
      idea: "Ý tưởng chủ đạo của DFS là sử dụng cơ chế Đệ quy (Recursion) hoặc một cấu trúc dữ liệu Ngăn xếp (Stack) để ghi nhớ lộ trình đã đi. Việc này cho phép thuật toán 'nhớ' được mình đã đến từ đâu để có thể quay lại chính xác ngã rẽ trước đó khi gặp ngõ cụt. Bằng cách kết hợp với một mảng đánh dấu các đỉnh đã thăm, DFS đảm bảo rằng nó sẽ không bao giờ bị rơi vào vòng lặp vô tận và sẽ hoàn thành việc khám phá toàn bộ đồ thị một cách có hệ thống và triệt để nhất.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<int> adj[100];\nbool visited[100];\n\nvoid dfs(int u) {\n    visited[u] = true;\n    cout << \"Đang thăm đỉnh: \" << u << endl;\n    for (int v : adj[u]) {\n        if (!visited[v]) {\n            dfs(v);\n        }\n    }\n}\n\nint main() {\n    // Tạo đồ thị mẫu\n    adj[1] = {2, 3};\n    adj[2] = {4, 5};\n    adj[3] = {6};\n    \n    cout << \"Bắt đầu hành trình DFS từ đỉnh 1:\" << endl;\n    dfs(1);\n    return 0;\n}",
      output: "Bắt đầu hành trình DFS từ đỉnh 1:\nĐang thăm đỉnh: 1\nĐang thăm đỉnh: 2\nĐang thăm đỉnh: 4\nĐang thăm đỉnh: 5\nĐang thăm đỉnh: 3\nĐang thăm đỉnh: 6",
      explanation: "Trong đoạn mã DFS đệ quy này, hàm 'dfs(u)' thực hiện hai nhiệm vụ quan trọng ngay khi bắt đầu: đánh dấu đỉnh 'u' là đã thăm (visited[u] = true) và xử lý dữ liệu tại đỉnh đó. Sau đó, nó sử dụng một vòng lặp để duyệt qua danh sách các đỉnh kề 'v' của 'u'. Với mỗi đỉnh 'v' chưa được thăm, thuật toán lại tự gọi chính nó (dfs(v)), tạo ra một hiệu ứng 'đi sâu' liên tục. Khi một lời gọi hàm kết thúc (gặp ngõ cụt), chương trình sẽ tự động quay lại dòng lệnh tiếp theo của hàm gọi nó, thực hiện quá trình quay lui một cách tự nhiên nhờ vào cơ chế quản lý ngăn xếp của ngôn ngữ lập trình.",
      simpleExplanation: "DFS giống như việc bạn đang khám phá một hang động kỳ bí có nhiều ngách nhỏ. Bạn chọn một ngách và cứ đi sâu mãi vào trong, đi cho đến khi nào chạm vách đá không đi được nữa thì thôi. Lúc đó, bạn mới lùi lại từng bước một cho đến khi thấy một ngách khác mà mình chưa thử. Quá trình này lặp lại cho đến khi toàn bộ hang động được khám phá.",
      whenToUse: "Sử dụng DFS khi bạn muốn duyệt toàn bộ đồ thị, tìm các thành phần liên thông, hoặc giải quyết các bài toán tìm đường đi trong mê cung.",
      commonMistakes: "Quên đánh dấu đỉnh đã thăm, dẫn đến vòng lặp vô tận.",
      quickTips: "DFS thường được cài đặt bằng đệ quy cho ngắn gọn, nhưng bạn cũng có thể dùng Stack nếu sợ tràn bộ nhớ đệm (Stack Overflow).",
      steps: [
        { line: 8, explanation: "Đánh dấu đỉnh hiện tại là đã thăm." },
        { line: 10, explanation: "Duyệt qua tất cả các đỉnh kề với đỉnh hiện tại." },
        { line: 11, explanation: "Nếu đỉnh kề chưa được thăm, tiếp tục gọi đệ quy DFS trên đỉnh đó." }
      ],
      examplePractice: {
        id: "l12_ex",
        title: "Thực hành DFS",
        difficulty: "Medium",
        description: "Cài đặt thuật toán DFS để duyệt đồ thị.",
        template: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<int> adj[100];\nbool visited[100];\n\nvoid dfs(int u) {\n    // Code của bạn\n}\n\nint main() {\n    int n, m; cin >> n >> m;\n    for(int i=0; i<m; i++) {\n        int u, v; cin >> u >> v;\n        adj[u].push_back(v);\n        adj[v].push_back(u);\n    }\n    dfs(1);\n    return 0;\n}",
        testCases: [
          { input: "3 2\n1 2\n1 3", expectedOutput: "1 2 3" }
        ]
      }
    },
    quizzes: generateQuizzes("l12", "DFS"),
    practices: generatePractices("l12", "DFS")
  },
  {
    id: "l15",
    title: "Đảo ngược mảng (Array Reversal)",
    category: "ADVANCED",
    content: {
      story: "Hãy tưởng tượng bạn đang có một hàng binh sĩ đang đứng xếp hàng theo thứ tự từ thấp đến cao. Đột nhiên, vị chỉ huy ra lệnh: 'Quay đằng sau!'. Bây giờ, người đứng cuối hàng lại trở thành người dẫn đầu, và người dẫn đầu lại đứng ở cuối. Trong lập trình, việc đảo ngược một mảng cũng giống như vậy. Đây là một kỹ thuật cơ bản nhưng cực kỳ quan trọng, giúp bạn thay đổi cấu trúc dữ liệu một cách linh hoạt để phục vụ cho các thuật toán phức tạp hơn như kiểm tra chuỗi đối xứng hay giải các bài toán về ngăn xếp.",
      concept: "Đảo ngược mảng (Array Reversal) là quá trình hoán đổi vị trí của các phần tử sao cho phần tử đầu tiên đổi chỗ cho phần tử cuối cùng, phần tử thứ hai đổi chỗ cho phần tử áp chót, và cứ tiếp tục như vậy cho đến khi gặp nhau ở giữa mảng. \n\nCó 3 cách phổ biến để thực hiện:\n1. **Kỹ thuật Hai con trỏ (Two Pointers):** Dùng 2 biến left và right chạy từ 2 đầu vào giữa. Đây là cách tối ưu nhất về bộ nhớ (In-place).\n2. **Dùng mảng phụ:** Tạo một mảng mới và chép ngược các phần tử từ mảng cũ sang. Cách này tốn thêm bộ nhớ O(N).\n3. **Dùng hàm thư viện:** C++ cung cấp sẵn hàm `std::reverse` cực kỳ tiện lợi.",
      example: "Mảng ban đầu: [1, 2, 3, 4, 5]\nBước 1: Đổi 1 và 5 (left=0, right=4) -> [5, 2, 3, 4, 1]\nBước 2: Đổi 2 and 4 (left=1, right=3) -> [5, 4, 3, 2, 1]\nBước 3: left=2, right=2 (Dừng lại vì left không còn nhỏ hơn right)\nKết quả: [5, 4, 3, 2, 1]",
      idea: "Sử dụng hai con trỏ chạy từ hai đầu mảng vào giữa và hoán đổi các cặp phần tử tương ứng. Kỹ thuật này giúp bạn đảo ngược mảng ngay tại chỗ (in-place) mà không cần tốn thêm bộ nhớ để tạo mảng mới, giúp chương trình chạy cực kỳ tối ưu.",
      code: "// Ví dụ 1: Cách thủ công dùng Hai con trỏ (Tối ưu nhất)\n#include <iostream>\n#include <algorithm>\nusing namespace std;\n\nvoid reverseManual(int a[], int n) {\n    int left = 0, right = n - 1;\n    while (left < right) {\n        swap(a[left], a[right]);\n        left++;\n        right--;\n    }\n}\n\n// Ví dụ 2: Dùng hàm reverse() của thư viện <algorithm>\nvoid reverseLibrary(int a[], int n) {\n    reverse(a, a + n);\n}\n\n// Ví dụ 3: Đảo ngược một đoạn cụ thể (ví dụ từ vị trí 1 đến 3)\nvoid reversePart(int a[], int start, int end) {\n    reverse(a + start, a + end + 1);\n}\n\nint main() {\n    int a[] = {1, 2, 3, 4, 5};\n    int n = 5;\n    \n    cout << \"Mảng gốc: \";\n    for(int i=0; i<n; i++) cout << a[i] << \" \";\n    \n    reverseManual(a, n);\n    cout << \"\\nSau khi đảo ngược: \";\n    for(int i=0; i<n; i++) cout << a[i] << \" \";\n    \n    return 0;\n}",
      output: "Mảng gốc: 1 2 3 4 5 \nSau khi đảo ngược: 5 4 3 2 1",
      explanation: "Trong ví dụ trên:\n- **Hàm reverseManual:** Sử dụng vòng lặp `while` với điều kiện `left < right`. Mỗi bước, chúng ta dùng `swap()` để hoán đổi giá trị tại hai vị trí này. Sau đó, `left` tăng lên để tiến về phía sau, `right` giảm xuống để lùi về phía trước. Khi chúng gặp nhau ở giữa, mảng đã được đảo ngược hoàn toàn.\n- **Hàm reverseLibrary:** Đây là cách ngắn gọn nhất. Hàm `reverse(start_pointer, end_pointer)` sẽ đảo ngược các phần tử trong khoảng từ `start` đến trước `end`.\n- **Độ phức tạp:** Cả hai cách đều có độ phức tạp thời gian là O(N/2) tương đương O(N), và độ phức tạp không gian là O(1) vì không dùng mảng phụ.",
      simpleExplanation: "Đảo ngược mảng giống như việc bạn lật ngược một xâu chuỗi hạt. Bạn lấy hạt ở đầu bên này đổi chỗ cho hạt ở đầu bên kia, rồi tiến dần vào trong cho đến khi hết chuỗi.",
      whenToUse: "Dùng khi bạn cần đảo ngược thứ tự dữ liệu, chuẩn bị cho các thuật toán xử lý chuỗi, hoặc khi cần duyệt dữ liệu theo chiều ngược lại một cách hiệu quả.",
      commonMistakes: "1. Lặp quá giữa mảng (khiến mảng bị đảo ngược... hai lần và trở về như cũ!).\n2. Sử dụng sai chỉ số cuối mảng (n thay vì n-1).\n3. Quên cập nhật biến left hoặc right dẫn đến vòng lặp vô tận.",
      quickTips: "Trong C++, bạn có thể dùng hàm có sẵn 'reverse(a, a + n)' từ thư viện <algorithm> để đảo ngược mảng cực nhanh chỉ với một dòng code!",
      steps: [
        { line: 6, explanation: "Khởi tạo con trỏ left ở đầu (0) và right ở cuối mảng (n-1)." },
        { line: 7, explanation: "Vòng lặp chạy khi left vẫn còn đứng trước right. Nếu mảng có số phần tử lẻ, phần tử ở giữa sẽ không bị đổi chỗ." },
        { line: 8, explanation: "Hàm swap(a, b) là hàm tích hợp sẵn trong C++ giúp đổi giá trị của hai biến." },
        { line: 9, explanation: "Tiến con trỏ left vào trong (tăng lên) và lùi con trỏ right vào trong (giảm xuống)." }
      ]
    },
    quizzes: generateQuizzes("l15", "Array Reversal"),
    practices: generatePractices("l15", "Array Reversal")
  },
  {
    id: "l13",
    title: "Duyệt theo chiều rộng (BFS)",
    category: "GRAPH",
    content: {
      story: "Hãy tưởng tượng bạn đang ném một hòn đá xuống mặt hồ phẳng lặng. Những vòng tròn sóng nước sẽ lan tỏa từ tâm ra các điểm ở xa hơn theo từng lớp sóng đồng tâm. Đây chính là cách mà thuật toán Tìm kiếm theo chiều rộng (BFS) khám phá thế giới đồ thị: nó không đi sâu vào một ngách mà lan tỏa ra xung quanh, thăm tất cả những người hàng xóm gần nhất trước khi tiến xa hơn tới những người bạn của hàng xóm đó.",
      concept: "Duyệt theo chiều rộng (Breadth First Search - BFS) là một thuật toán duyệt đồ thị theo chiến lược 'loang' dần theo từng lớp. Bắt đầu từ một đỉnh nguồn, thuật toán sẽ thăm tất cả các đỉnh có khoảng cách là 1 (hàng xóm trực tiếp), sau đó mới chuyển sang thăm các đỉnh có khoảng cách là 2, rồi đến khoảng cách là 3, và cứ thế tiếp tục cho đến khi không còn đỉnh nào để khám phá. BFS đảm bảo rằng khi nó tìm thấy một đỉnh, con đường mà nó vừa đi qua chính là con đường ngắn nhất (tính theo số cạnh) từ đỉnh nguồn tới đỉnh đó. Đây là đặc tính cực kỳ quan trọng khiến BFS trở thành công cụ không thể thay thế trong việc tìm kiếm đường đi tối ưu.",
      example: "Hãy nghĩ về cách một tin đồn lan truyền trong một ngôi trường: Đầu tiên, bạn kể cho 3 người bạn thân nhất của mình (lớp 1). Sau đó, mỗi người bạn đó lại kể cho những người bạn khác của họ (lớp 2). Tin đồn sẽ lan tỏa rộng dần ra toàn trường theo từng 'vòng tròn quan hệ'. Những người ở gần bạn nhất sẽ biết tin sớm nhất, còn những người ở xa hơn sẽ biết muộn hơn. Cách lan truyền theo từng lớp người này chính là mô hình hoạt động chính xác của thuật toán BFS.",
      idea: "Ý tưởng then chốt của BFS là sử dụng một cấu trúc dữ liệu Hàng đợi (Queue) để quản lý thứ tự thăm các đỉnh. Đỉnh nào được phát hiện trước sẽ được đưa vào hàng đợi trước và do đó sẽ được lấy ra để thăm trước (theo nguyên tắc FIFO - First In, First Out). Bằng cách này, thuật toán luôn ưu tiên xử lý hết các đỉnh ở cùng một mức độ 'gần' trước khi tiến xa hơn. Kết hợp với một mảng đánh dấu các đỉnh đã thăm, BFS giúp chúng ta khám phá đồ thị một cách công bằng và có hệ thống, không bao giờ bị sa lầy vào một nhánh quá sâu.",
      code: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nvoid bfs(int startNode, vector<int> adj[], int n) {\n    vector<bool> visited(n + 1, false);\n    queue<int> q;\n    \n    visited[startNode] = true;\n    q.push(startNode);\n    \n    cout << \"Thứ tự thăm các đỉnh: \";\n    while (!q.empty()) {\n        int u = q.front();\n        q.pop();\n        cout << u << \" \";\n        \n        for (int v : adj[u]) {\n            if (!visited[v]) {\n                visited[v] = true;\n                q.push(v);\n            }\n        }\n    }\n    cout << endl;\n}\n\nint main() {\n    vector<int> adj[10];\n    adj[1] = {2, 3};\n    adj[2] = {4};\n    adj[3] = {5};\n    \n    bfs(1, adj, 5);\n    return 0;\n}",
      output: "Thứ tự thăm các đỉnh: 1 2 3 4 5",
      explanation: "Trong thuật toán BFS, chúng ta bắt đầu bằng cách cho đỉnh nguồn vào hàng đợi và đánh dấu nó đã thăm. Trong vòng lặp 'while', chúng ta liên tục lấy đỉnh 'u' ở đầu hàng đợi ra để xử lý. Với mỗi đỉnh 'u', chúng ta duyệt qua tất cả các hàng xóm 'v' của nó. Nếu 'v' chưa được thăm, chúng ta lập tức đánh dấu nó đã thăm và cho vào cuối hàng đợi để chờ đến lượt xử lý sau. Việc đánh dấu 'visited' ngay khi cho vào hàng đợi là cực kỳ quan trọng để tránh việc một đỉnh bị đẩy vào hàng đợi nhiều lần, giúp thuật toán chạy hiệu quả với thời gian O(V+E), trong đó V là số đỉnh và E là số cạnh.",
      simpleExplanation: "BFS giống như việc bạn đang đi tìm một người bạn trong một tòa nhà chung cư nhiều tầng. Thay vì chạy thẳng lên tầng cao nhất, bạn quyết định kiểm tra kỹ lưỡng từng tầng một. Đầu tiên bạn kiểm tra tất cả các phòng ở tầng 1. Nếu không thấy, bạn mới di chuyển lên tầng 2 và kiểm tra mọi phòng ở đó, rồi mới lên tầng 3. Cách tìm kiếm 'quét sạch từng tầng' này giúp bạn chắc chắn rằng mình sẽ tìm thấy người bạn đó ở vị trí gần mặt đất nhất có thể, và không bao giờ bỏ sót bất kỳ căn phòng nào ở các tầng thấp hơn.",
      whenToUse: "BFS là 'ông vua' trong việc tìm đường đi ngắn nhất trên đồ thị không có trọng số (hoặc các cạnh có độ dài bằng nhau). Nó cũng được dùng để tìm các thành phần liên thông, kiểm tra đồ thị hai phía, hoặc trong các bài toán về trò chơi (như tìm số bước ít nhất để giải một khối Rubik). Trong lĩnh vực mạng máy tính, BFS được dùng để tìm kiếm các nút lân cận trong mạng ngang hàng (P2P) hoặc trong các thuật toán tìm kiếm đường truyền dữ liệu tối ưu. Nếu bạn thấy từ khóa 'ngắn nhất' hoặc 'ít bước nhất', hãy nghĩ ngay đến BFS!",
      commonMistakes: "1. Quên đánh dấu 'visited' khi cho đỉnh vào hàng đợi: Đây là lỗi kinh điển khiến hàng đợi bị phình to vô hạn và làm chương trình chạy cực chậm hoặc hết bộ nhớ.\n2. Sử dụng sai cấu trúc dữ liệu: Dùng Stack thay vì Queue sẽ khiến thuật toán hoạt động giống DFS hơn là BFS.\n3. Không xử lý đồ thị không liên thông: Tương tự DFS, bạn cần một vòng lặp ngoài nếu muốn thăm tất cả các đỉnh trong một đồ thị bị chia cắt.\n4. Nhầm lẫn về đường đi ngắn nhất: BFS chỉ tìm được đường đi ngắn nhất khi các cạnh không có trọng số. Nếu các cạnh có độ dài khác nhau, bạn phải dùng thuật toán Dijkstra.",
      quickTips: "Một mẹo nhỏ để quản lý khoảng cách: Bạn có thể dùng một mảng `dist[]` để lưu khoảng cách từ đỉnh nguồn đến mọi đỉnh khác. Khi thăm đỉnh 'v' từ đỉnh 'u', hãy đặt `dist[v] = dist[u] + 1`. Điều này giúp bạn không chỉ biết thứ tự thăm mà còn biết chính xác mỗi đỉnh cách nguồn bao xa. Hãy luôn nhớ: BFS là 'loang', là 'sóng nước', là sự công bằng trong việc khám phá mọi hướng cùng một lúc!",
      steps: [
        { line: 11, explanation: "Đánh dấu đỉnh bắt đầu đã thăm và cho vào hàng đợi." },
        { line: 13, explanation: "Lặp cho đến khi không còn đỉnh nào để thăm." },
        { line: 14, explanation: "Lấy đỉnh ở đầu hàng đợi ra để xử lý." },
        { line: 18, explanation: "Duyệt qua các đỉnh hàng xóm của đỉnh hiện tại." },
        { line: 20, explanation: "Nếu hàng xóm chưa thăm, đánh dấu đã thăm và cho vào cuối hàng đợi." }
      ],
      examplePractice: {
        id: "l13_ex",
        title: "BOSS: Chúa Tể Những Làn Sóng",
        difficulty: "Hard",
        isBoss: true,
        description: "Chúa Tể Những Làn Sóng đang tấn công! Hãy dùng BFS để tìm khoảng cách ngắn nhất từ đỉnh 1 đến đỉnh N. Đồ thị có N đỉnh và M cạnh không trọng số.",
        template: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nint main() {\n    int n, m; cin >> n >> m;\n    vector<int> adj[n+1];\n    for(int i=0; i<m; i++) {\n        int u, v; cin >> u >> v;\n        adj[u].push_back(v);\n        adj[v].push_back(u);\n    }\n    // Code của bạn để tìm khoảng cách từ 1 đến n\n    return 0;\n}",
        testCases: [
          { input: "3 2\n1 2\n2 3", expectedOutput: "2" }
        ]
      }
    },
    quizzes: generateQuizzes("l13", "BFS"),
    practices: generatePractices("l13", "BFS")
  },
  {
    id: "l14",
    title: "Map & Set (Cấu trúc dữ liệu ánh xạ)",
    category: "STL",
    content: {
      story: "Hãy tưởng tượng bạn là một vị quản gia đại tài đang quản lý một lâu đài cổ kính với hàng ngàn báu vật. Để giữ cho mọi thứ ngăn nắp, bạn sử dụng hai công cụ thần kỳ:\n\n1. **Chiếc Túi Lọc (std::set):** Chiếc túi này có một phép thuật đặc biệt là nó chỉ chấp nhận những vật phẩm duy nhất. Nếu bạn bỏ vào một viên kim cương, rồi lại cố tình bỏ thêm một viên kim cương y hệt, chiếc túi sẽ tự động nhận diện và chỉ giữ lại đúng một viên duy nhất. Ngoài ra, chiếc túi này còn tự động sắp xếp các báu vật theo thứ tự từ nhỏ đến lớn để bạn dễ dàng tìm kiếm.\n\n2. **Cuốn Sổ Danh Bạ (std::map):** Đây là nơi bạn ghi chép thông tin theo cặp 'Tên vật phẩm' và 'Vị trí cất giữ'. Ví dụ: 'Chìa khóa vàng' -> 'Ngăn kéo 1'. Mỗi khi cần tìm chìa khóa vàng, bạn chỉ cần tra cứu tên (Key) và ngay lập tức biết được vị trí (Value) của nó. Trong cuốn sổ này, mỗi cái tên (Key) chỉ được xuất hiện một lần duy nhất, giúp việc quản lý trở nên cực kỳ chính xác và không bao giờ bị nhầm lẫn giữa các báu vật với nhau.",
      concept: "Trong ngôn ngữ C++, `std::set` và `std::map` là hai cấu trúc dữ liệu cực kỳ mạnh mẽ và linh hoạt thuộc thư viện chuẩn STL. `std::set` là một tập hợp các phần tử mà mỗi phần tử là duy nhất (không có sự trùng lặp) và chúng luôn được tự động sắp xếp theo một thứ tự xác định (thường là tăng dần). Trong khi đó, `std::map` là một tập hợp các cặp Khóa - Giá trị (Key - Value), cho phép bạn ánh xạ một thông tin này sang một thông tin khác một cách nhanh chóng. Cả hai cấu trúc này đều được triển khai dựa trên cấu trúc cây cân bằng (thường là cây Đỏ-Đen), giúp cho các thao tác tìm kiếm, thêm mới và xóa phần tử đều đạt được tốc độ cực kỳ ấn tượng là O(log N), ngay cả khi bạn đang xử lý hàng triệu bản ghi dữ liệu.",
      idea: "Ý tưởng cốt lõi của Set và Map là giúp lập trình viên quản lý dữ liệu một cách có hệ thống và tối ưu hóa việc tra cứu. Thay vì phải duyệt qua toàn bộ mảng để tìm một phần tử (mất thời gian O(N)), Set và Map cho phép bạn tìm thấy thứ mình cần chỉ trong 'nháy mắt' nhờ vào cấu trúc cây thông minh. Hãy coi Set như một bộ lọc tự động giúp loại bỏ mọi sự trùng lặp phiền toái, và coi Map như một cuốn từ điển vạn năng giúp bạn kết nối các mảnh thông tin lại với nhau. Việc làm chủ hai cấu trúc dữ liệu này sẽ nâng tầm kỹ năng lập trình của bạn, giúp bạn giải quyết được những bài toán phức tạp về quản lý dữ liệu và tối ưu hóa hiệu suất chương trình một cách chuyên nghiệp nhất.",
      example: "// Ví dụ minh họa về Set\nset<int> s = {5, 2, 8, 2, 5};\n// Kết quả trong Set s sẽ chỉ còn: {2, 5, 8} (Đã lọc trùng và sắp xếp)\n\n// Ví dụ minh họa về Map\nmap<string, int> scores;\nscores[\"An\"] = 95;\nscores[\"Bình\"] = 88;\n// \"An\" là Khóa (Key), 95 là Giá trị (Value) tương ứng.",
      code: "#include <iostream>\n#include <map>\n#include <set>\n#include <string>\nusing namespace std;\n\nint main() {\n    cout << \"--- KHÁM PHÁ SỨC MẠNH CỦA SET ---\" << endl;\n    set<int> s;\n    s.insert(30);\n    s.insert(10);\n    s.insert(20);\n    s.insert(10); // Thêm số 10 lần nữa, Set sẽ tự động bỏ qua\n\n    cout << \"Các phần tử trong Set (đã tự động sắp xếp): \";\n    for(int x : s) cout << x << \" \"; \n    cout << \"\\nSố lượng phần tử thực tế: \" << s.size() << endl;\n\n    cout << \"\\n--- KHÁM PHÁ SỨC MẠNH CỦA MAP ---\" << endl;\n    map<string, string> dictionary;\n    dictionary[\"Apple\"] = \"Quả táo\";\n    dictionary[\"Book\"] = \"Cuốn sách\";\n    dictionary[\"Code\"] = \"Mã nguồn\";\n\n    string key = \"Apple\";\n    cout << \"Nghĩa của từ '\" << key << \"' là: \" << dictionary[key] << endl;\n\n    // Kiểm tra sự tồn tại của một từ\n    if(dictionary.count(\"Laptop\")) {\n        cout << \"Tìm thấy Laptop!\" << endl;\n    } else {\n        cout << \"Không tìm thấy từ 'Laptop' trong từ điển.\" << endl;\n    }\n\n    return 0;\n}",
      output: "--- KHÁM PHÁ SỨC MẠNH CỦA SET ---\nCác phần tử trong Set (đã tự động sắp xếp): 10 20 30 \nSố lượng phần tử thực tế: 3\n\n--- KHÁM PHÁ SỨC MẠNH CỦA MAP ---\nNghĩa của từ 'Apple' la: Quả táo\nKhông tìm thấy từ 'Laptop' trong từ điển.",
      explanation: "Trong chương trình minh họa trên, chúng ta thấy rõ sự khác biệt: \n1. Với Set: Mặc dù chúng ta chèn số 10 hai lần, nhưng khi in ra, Set chỉ giữ lại một số 10 duy nhất và các số 10, 20, 30 đã được tự động sắp xếp tăng dần dù thứ tự chèn là khác nhau. \n2. Với Map: Chúng ta sử dụng toán tử `[]` để gán giá trị cho các khóa chuỗi. Khi truy cập `dictionary[\"Apple\"]`, Map sẽ trả về giá trị tương ứng là 'Quả táo' cực kỳ nhanh chóng. Hàm `count()` là một công cụ hữu ích để kiểm tra xem một khóa có tồn tại trong Map hay không trước khi chúng ta thực hiện các thao tác khác, giúp tránh việc vô tình tạo ra các khóa mới không mong muốn trong bộ nhớ.",
      simpleExplanation: "Hãy tưởng tượng Set giống như một danh sách khách mời trong một bữa tiệc: Mỗi người chỉ có tên một lần duy nhất trong danh sách, và danh sách được xếp theo bảng chữ cái để bảo vệ cửa dễ dàng kiểm tra. Còn Map thì giống như một chiếc tủ gửi đồ ở siêu thị: Mỗi chiếc chìa khóa (Key) sẽ mở được đúng một ngăn tủ chứa đồ của bạn (Value). Bạn không thể có hai chiếc chìa khóa giống hệt nhau mở hai ngăn khác nhau, và mỗi khi bạn đưa chìa khóa vào, bạn sẽ tìm thấy ngay lập tức món đồ mình đã gửi mà không cần phải lục tung cả cái tủ lên.",
      whenToUse: "Bạn nên sử dụng Set khi cần lọc bỏ các phần tử trùng lặp trong một tập hợp dữ liệu hoặc khi cần duy trì một danh sách các phần tử luôn được sắp xếp. Map là lựa chọn hoàn hảo khi bạn cần xây dựng một hệ thống tra cứu thông tin (như từ điển, danh bạ điện thoại) hoặc khi cần đếm tần suất xuất hiện của các phần tử (với Key là phần tử và Value là số lần xuất hiện). Ngoài ra, hai cấu trúc này còn rất hữu ích trong các bài toán về đồ thị để đánh dấu các đỉnh đã thăm hoặc lưu trữ các mối quan hệ phức tạp giữa các đối tượng dữ liệu khác nhau trong chương trình của bạn.",
      commonMistakes: "1. Lạm dụng toán tử []: Nếu bạn truy cập một khóa không tồn tại bằng `[]`, Map sẽ tự động tạo ra khóa đó với giá trị mặc định (thường là 0 hoặc chuỗi rỗng), làm tiêu tốn bộ nhớ không cần thiết. Hãy dùng `find()` hoặc `count()` để kiểm tra trước.\n2. Quên thư viện: Luôn nhớ `#include <set>` hoặc `#include <map>` ở đầu chương trình.\n3. Nhầm lẫn về hiệu năng: Set và Map thông thường có tốc độ O(log N). Nếu bạn không cần dữ liệu được sắp xếp, hãy sử dụng `unordered_set` hoặc `unordered_map` để đạt được tốc độ O(1) nhanh hơn rất nhiều.\n4. Cố gắng thay đổi Khóa (Key) trực tiếp: Khóa trong Map là bất biến sau khi đã chèn, nếu muốn đổi Khóa, bạn phải xóa cặp cũ và chèn cặp mới.",
      quickTips: "- `s.erase(x)`: Xóa phần tử x khỏi Set.\n- `m.clear()`: Xóa sạch toàn bộ dữ liệu trong Map.\n- `m.size()`: Xem hiện tại có bao nhiêu cặp dữ liệu trong Map.\n- Để duyệt qua Map một cách hiện đại, hãy dùng: `for(auto const& [key, val] : myMap)` (yêu cầu chuẩn C++17 trở lên).\n- Luôn ưu tiên dùng `count()` để kiểm tra sự tồn tại của phần tử vì nó trả về 0 hoặc 1, rất ngắn gọn và rõ ràng.",
      steps: [
        { line: 9, explanation: "Khai báo một Set chứa các số nguyên." },
        { line: 13, explanation: "Thêm số 10 lần thứ hai, Set sẽ tự động bỏ qua vì đã tồn tại." },
        { line: 20, explanation: "Khai báo Map ánh xạ từ chuỗi (Tiếng Anh) sang chuỗi (Tiếng Việt)." },
        { line: 29, explanation: "Sử dụng count() để kiểm tra xem từ khóa có tồn tại hay không mà không làm thay đổi Map." }
      ]
    },
    quizzes: generateQuizzes("l14", "Map & Set"),
    practices: generatePractices("l14", "Map & Set")
  },
  {
    id: "l16",
    title: "Con trỏ (Pointers)",
    category: "POINTERS",
    content: {
      story: "Hãy tưởng tượng bạn đang tìm nhà của một người bạn. Bạn không cầm trên tay ngôi nhà đó, mà bạn cầm một mảnh giấy ghi địa chỉ: 'Số 123, Đường ABC'. Mảnh giấy đó chính là con trỏ. Nó không phải là giá trị (ngôi nhà), mà nó trỏ đến nơi lưu trữ giá trị đó trong bộ nhớ máy tính. Việc nắm giữ địa chỉ cho phép bạn đến tận nơi để thay đổi nội dung bên trong ngôi nhà mà không cần phải di chuyển cả ngôi nhà đi nơi khác.",
      concept: "Con trỏ (Pointer) là một loại biến đặc biệt trong C++. Thay vì lưu trữ các giá trị thông thường như số nguyên hay ký tự, con trỏ lưu trữ địa chỉ bộ nhớ của một biến khác. Mỗi biến trong chương trình đều được cấp một 'địa chỉ' duy nhất trong RAM. Con trỏ cho phép chúng ta thao tác trực tiếp với bộ nhớ, giúp chương trình chạy nhanh hơn và linh hoạt hơn trong việc quản lý dữ liệu phức tạp.",
      example: "int x = 10;\nint* p = &x; // p luu dia chi cua x\ncout << p; // In ra dia chi (vi du: 0x7ffe...)\ncout << *p; // In ra gia tri tai dia chi do (10)",
      idea: "Ý tưởng cốt lõi của con trỏ là giúp chúng ta làm việc trực tiếp với 'bản gốc' của dữ liệu thay vì làm việc với 'bản sao'. Khi bạn truyền một biến vào hàm theo cách thông thường, máy tính sẽ tạo ra một bản sao. Nhưng nếu bạn truyền địa chỉ (con trỏ), hàm đó có thể thay đổi trực tiếp giá trị của biến gốc. Điều này cực kỳ quan trọng khi xử lý các dữ liệu lớn hoặc khi cần quản lý bộ nhớ một cách thủ công để tối ưu hóa hiệu suất.",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x;\n    cout << \"Nhap mot so nguyen bat ky: \";\n    cin >> x;\n\n    // Khai bao con tro p va gan dia chi cua x cho p\n    int* p = &x;\n\n    cout << \"Gia tri cua x: \" << x << endl;\n    cout << \"Dia chi cua x trong bo nho (&x): \" << &x << endl;\n    cout << \"Gia tri cua con tro p (dia chi cua x): \" << p << endl;\n    cout << \"Gia tri ma con tro p dang tro toi (*p): \" << *p << endl;\n\n    cout << \"\\nNhap gia tri moi de thay doi x thong qua con tro p: \";\n    cin >> *p; // Thay doi gia tri tai dia chi ma p tro toi\n\n    cout << \"Gia tri moi cua x sau khi thay doi qua con tro: \" << x << endl;\n\n    return 0;\n}",
      output: "Nhap mot so nguyen bat ky: 10\nGia tri cua x: 10\nDia chi cua x trong bo nho (&x): 0x7ffd...\nGia tri cua con tro p (dia chi cua x): 0x7ffd...\nGia tri ma con tro p dang tro toi (*p): 10\n\nNhap gia tri moi de thay doi x thong qua con tro p: 20\nGia tri moi cua x sau khi thay doi qua con tro: 20",
      explanation: "Trong C++, chúng ta sử dụng toán tử '&' (Address-of) để lấy địa chỉ của một biến và toán tử '*' (Dereference) để truy cập vào giá trị tại địa chỉ mà con trỏ đang nắm giữ. Hướng dẫn khai báo: Kieu_du_lieu* ten_con_tro; Ví dụ: int* p; có nghĩa là p là một con trỏ trỏ đến một số nguyên. Việc thay đổi giá trị thông qua *p sẽ tác động trực tiếp lên biến gốc mà nó đang trỏ tới, đây là một kỹ thuật cực kỳ mạnh mẽ trong lập trình hệ thống và quản lý bộ nhớ động.",
      simpleExplanation: "Con trỏ giống như một chiếc điều khiển từ xa. Chiếc điều khiển không phải là cái TV, nhưng nó biết cái TV ở đâu và có thể thay đổi kênh hoặc âm lượng của cái TV đó từ xa. Nếu bạn có hai chiếc điều khiển cùng trỏ vào một cái TV, cả hai đều có thể thay đổi trạng thái của nó.",
      whenToUse: "Sử dụng con trỏ khi bạn cần quản lý bộ nhớ động (cấp phát vùng nhớ khi chương trình đang chạy), khi cần truyền tham chiếu để thay đổi giá trị biến trong hàm, hoặc khi làm việc với các cấu trúc dữ liệu phức tạp như danh sách liên kết (Linked List) và cây (Tree).",
      commonMistakes: "1. Sử dụng con trỏ chưa được khởi tạo (con trỏ rác), dẫn đến lỗi truy cập bộ nhớ trái phép.\n2. Nhầm lẫn giữa p (địa chỉ) và *p (giá trị tại địa chỉ đó).\n3. Quên giải phóng bộ nhớ khi sử dụng cấp phát động (gây rò rỉ bộ nhớ).",
      quickTips: "Luôn khởi tạo con trỏ bằng NULL hoặc nullptr nếu bạn chưa có địa chỉ cụ thể để gán cho nó. Điều này giúp bạn dễ dàng kiểm tra xem con trỏ có đang trỏ vào vùng nhớ hợp lệ hay không trước khi sử dụng.",
      steps: [
        { line: 10, explanation: "Khai báo con trỏ p trỏ đến kiểu int và gán địa chỉ của x cho nó bằng toán tử &." },
        { line: 14, explanation: "In ra giá trị của p, chính là địa chỉ bộ nhớ của x." },
        { line: 15, explanation: "Sử dụng toán tử * trước p để lấy giá trị thực sự đang nằm tại địa chỉ đó." },
        { line: 18, explanation: "Nhập dữ liệu trực tiếp vào vùng nhớ mà p đang trỏ tới, làm thay đổi x." }
      ]
    },
    quizzes: generateQuizzes("l16", "Con trỏ"),
    practices: generatePractices("l16", "Con trỏ")
  }
,
  {
    id: "algo_1",
    title: "Hoán đổi 2 số (Swap 2 numbers)",
    category: "ALGORITHM",
    content: {
      story: "Bạn có hai chiếc ly: một ly chứa nước cam và một ly chứa nước táo. Bạn muốn đổi nước cam sang ly nước táo và ngược lại. Bạn không thể đổ trực tiếp vì chúng sẽ bị trộn lẫn. Giải pháp là bạn cần một chiếc ly thứ ba (ly tạm thời). Bạn đổ nước cam vào ly tạm, sau đó đổ nước táo vào ly cũ của nước cam, và cuối cùng đổ nước cam từ ly tạm vào ly cũ của nước táo. Thế là xong! Hai loại nước đã đổi chỗ cho nhau một cách hoàn hảo.",
      concept: "Hoán đổi (Swap) là thao tác cơ bản nhất trong lập trình, thường được dùng trong các thuật toán sắp xếp. Nó giúp đổi chỗ giá trị của hai biến cho nhau thông qua một biến trung gian để đảm bảo dữ liệu không bị mất mát trong quá trình chuyển đổi.",
      example: "Cho a = 5, b = 10.\nSau khi hoán đổi: a = 10, b = 5.",
      idea: "Sử dụng một biến trung gian (thường đặt tên là temp) để giữ giá trị của biến thứ nhất, sau đó gán giá trị của biến thứ hai cho biến thứ nhất, và cuối cùng lấy giá trị từ biến trung gian gán lại cho biến thứ hai.",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cout << \"Nhap so thu nhat (a): \";\n    cin >> a;\n    cout << \"Nhap so thu hai (b): \";\n    cin >> b;\n\n    cout << \"Truoc khi hoan doi: a = \" << a << \", b = \" << b << endl;\n\n    // Thuat toan hoan doi dung bien tam\n    int temp = a; // Buoc 1: Cat gia tri cua a vao bien tam\n    a = b;        // Buoc 2: Gan gia tri cua b cho a\n    b = temp;     // Buoc 3: Lay gia tri tu bien tam gan cho b\n\n    cout << \"Sau khi hoan doi: a = \" << a << \", b = \" << b << endl;\n\n    return 0;\n}",
      output: "Nhap so thu nhat (a): 5\nNhap so thu hai (b): 10\nTruoc khi hoan doi: a = 5, b = 10\nSau khi hoan doi: a = 10, b = 5",
      explanation: "Trong chương trình này, chúng ta khai báo hai biến số nguyên a và b để nhận dữ liệu từ người dùng thông qua lệnh cin. Để hoán đổi, chúng ta cần một biến 'temp' đóng vai trò như một kho lưu trữ tạm thời. Hướng dẫn khai báo: int temp = a; dòng này rất quan trọng vì nếu bạn gán a = b ngay lập tức, giá trị cũ của a sẽ bị mất vĩnh viễn và bạn không thể gán nó cho b được nữa. Việc sử dụng biến tạm đảm bảo quy trình diễn ra an toàn và chính xác.",
      simpleExplanation: "Hoán đổi giống như việc bạn đổi chỗ hai người đang ngồi trên hai chiếc ghế. Bạn cần một người đứng dậy (biến tạm) để người kia có chỗ ngồi vào, sau đó người đang đứng mới ngồi vào chiếc ghế vừa trống.",
      whenToUse: "Dùng trong mọi thuật toán cần sắp xếp dữ liệu, khi cần đảo ngược mảng, hoặc đơn giản là khi bạn muốn thay đổi vị trí của hai mảnh thông tin trong bộ nhớ.",
      commonMistakes: "1. Quên dùng biến tạm (gán a = b rồi b = a sẽ khiến cả hai đều bằng b).\n2. Khai báo biến tạm sai kiểu dữ liệu so với hai biến cần hoán đổi.",
      quickTips: "Trong C++ hiện đại, bạn có thể dùng hàm có sẵn swap(a, b) từ thư viện <algorithm> để thực hiện việc này chỉ trong một dòng duy nhất mà không cần tự viết biến tạm!",
      steps: [
        { line: 14, explanation: "Lưu giá trị của a vào biến tạm thời temp để không bị mất." },
        { line: 15, explanation: "Gán giá trị của b cho a. Bây giờ a đã mang giá trị mới." },
        { line: 16, explanation: "Lấy giá trị cũ của a (đang nằm trong temp) gán cho b." }
      ]
    },
    quizzes: generateQuizzes("algo_1", "Hoán đổi 2 số"),
    practices: generatePractices("algo_1", "Hoán đổi 2 số")
  },
  {
    id: "algo_2",
    title: "Tìm số lớn nhất trong 3 số (Find Max of 3)",
    category: "ALGORITHM",
    content: {
      story: "Ba người bạn đang đứng cạnh nhau và muốn biết ai là người cao nhất để làm đội trưởng. Đầu tiên, người thứ nhất so chiều cao với người thứ hai, ai cao hơn sẽ được tạm thời giữ danh hiệu 'cao nhất'. Sau đó, người đang giữ danh hiệu này sẽ so tiếp với người thứ ba. Người cuối cùng chiến thắng chính là người cao nhất trong cả ba người. Cách làm từng bước này giúp chúng ta không bao giờ bị nhầm lẫn dù có bao nhiêu người đi chăng nữa.",
      concept: "Tìm giá trị lớn nhất (Max) trong một tập hợp là bài toán so sánh cơ bản trong lập trình. Với 3 số, chúng ta sử dụng các câu lệnh điều kiện if để so sánh lần lượt hoặc sử dụng một biến trung gian để lưu giữ giá trị lớn nhất tạm thời trong suốt quá trình kiểm tra.",
      example: "Cho a = 10, b = 25, c = 15.\nBước 1: Giả sử Max là a (10).\nBước 2: So sánh b với Max. Vì 25 > 10 nên Max trở thành 25.\nBước 3: So sánh c với Max. Vì 15 < 25 nên Max vẫn là 25.\nKết quả: 25.",
      idea: "Khởi tạo một biến max_val bằng giá trị của số thứ nhất. Sau đó lần lượt so sánh max_val với các số còn lại. Nếu tìm thấy số nào lớn hơn max_val, ta cập nhật max_val bằng số đó. Cuối cùng, max_val sẽ chứa giá trị lớn nhất của cả tập hợp.",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b, c;\n    cout << \"Nhap ba so nguyen (cach nhau boi khoang trang): \";\n    cin >> a >> b >> c;\n\n    // Thuat toan tim Max dung bien trung gian\n    int max_val = a; // Gia su so dau tien la lon nhat\n\n    if (b > max_val) {\n        max_val = b; // Neu b lon hon, cap nhat max_val\n    }\n\n    if (c > max_val) {\n        max_val = c; // Neu c lon hon, cap nhat max_val\n    }\n\n    cout << \"So lon nhat trong ba so la: \" << max_val << endl;\n\n    return 0;\n}",
      output: "Nhap ba so nguyen (cach nhau boi khoang trang): 10 25 15\nSo lon nhat trong ba so la: 25",
      explanation: "Trong chương trình này, chúng ta sử dụng lệnh cin để nhập cùng lúc 3 biến a, b, c. Chiến thuật ở đây là dùng biến 'max_val' để 'giữ chỗ' cho giá trị lớn nhất. Hướng dẫn khai báo: int max_val = a; Việc gán giá trị đầu tiên cho max_val là một bước khởi đầu an toàn. Sau đó, mỗi câu lệnh if sẽ đóng vai trò như một vòng kiểm soát: nếu điều kiện đúng, giá trị mới sẽ được ghi đè vào max_val. Cách tiếp cận này rất dễ mở rộng cho 4, 5 hoặc hàng ngàn số khác nhau bằng cách sử dụng vòng lặp.",
      simpleExplanation: "Tìm Max giống như một cuộc thi đấu loại trực tiếp. Hai số đầu tiên đấu với nhau, số nào thắng sẽ đấu tiếp với số thứ ba. Số cuối cùng còn trụ lại chính là nhà vô địch.",
      whenToUse: "Dùng khi cần tìm giá trị cực đại trong các bài toán thống kê, so sánh điểm số, hoặc xác định giới hạn trong các thuật toán đồ họa và xử lý dữ liệu.",
      commonMistakes: "1. So sánh thiếu trường hợp (ví dụ chỉ so a với b mà quên c).\n2. Sử dụng sai toán tử so sánh (dùng < thay vì >).\n3. Không khởi tạo giá trị ban đầu cho biến max_val.",
      quickTips: "Trong C++, bạn có thể dùng hàm max(a, max(b, c)) hoặc max({a, b, c}) (C++11) để tìm giá trị lớn nhất một cách cực kỳ nhanh gọn mà không cần viết nhiều câu lệnh if!",
      steps: [
        { line: 10, explanation: "Khởi tạo giá trị lớn nhất tạm thời bằng số đầu tiên." },
        { line: 12, explanation: "So sánh số thứ hai với giá trị lớn nhất hiện tại." },
        { line: 16, explanation: "So sánh số thứ ba với giá trị lớn nhất hiện tại." }
      ]
    },
    quizzes: generateQuizzes("algo_2", "Tìm Max 3 số"),
    practices: generatePractices("algo_2", "Tìm Max 3 số")
  },
  {
    id: "algo_3",
    title: "Tính tổng mảng (Array Sum)",
    category: "ALGORITHM",
    content: {
      story: "Bạn là một kế toán đang kiểm kê hàng hóa trong kho. Mỗi kệ hàng có một số lượng sản phẩm nhất định. Để biết tổng số sản phẩm trong kho, bạn đi từ kệ đầu tiên đến kệ cuối cùng, cộng dồn số lượng của từng kệ vào một cuốn sổ tay. Khi đi hết các kệ, con số cuối cùng trong sổ chính là tổng số hàng bạn có. Việc cộng dồn từng bước này giúp bạn quản lý được lượng dữ liệu khổng lồ một cách chính xác và không bao giờ bị sót.",
      concept: "Tính tổng mảng là thao tác duyệt qua tất cả các phần tử của mảng và cộng dồn giá trị của chúng vào một biến tích lũy (thường khởi tạo bằng 0). Đây là nền tảng cho nhiều bài toán thống kê dữ liệu và tính toán trung bình cộng.",
      example: "Cho mảng A = [1, 2, 3, 4, 5].\nTổng = 1 + 2 + 3 + 4 + 5 = 15.",
      idea: "Khởi tạo một biến sum bằng 0. Sử dụng vòng lặp for để đi qua từng chỉ số của mảng từ 0 đến n-1. Tại mỗi bước, lấy giá trị của phần tử hiện tại cộng thêm vào biến sum. Sau khi vòng lặp kết thúc, biến sum sẽ chứa tổng của toàn bộ mảng.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cout << \"Nhap so luong phan tu cua mang: \";\n    cin >> n;\n\n    vector<int> a(n);\n    cout << \"Nhap \" << n << \" phan tu cua mang:\" << endl;\n    for (int i = 0; i < n; i++) {\n        cin >> a[i];\n    }\n\n    long long sum = 0; // Dung long long de tranh tran so\n    for (int i = 0; i < n; i++) {\n        sum += a[i]; // Cong don tung phan tu vao sum\n    }\n\n    cout << \"Tong cac phan tu trong mang la: \" << sum << endl;\n\n    return 0;\n}",
      output: "Nhap so luong phan tu cua mang: 5\nNhap 5 phan tu cua mang:\n1 2 3 4 5\nTong cac phan tu trong mang la: 15",
      explanation: "Trong chương trình này, chúng ta sử dụng vector để lưu trữ mảng với kích thước n do người dùng nhập vào. Hướng dẫn khai báo: long long sum = 0; Chúng ta sử dụng kiểu dữ liệu 'long long' thay vì 'int' cho biến sum vì khi cộng dồn nhiều số nguyên lớn, kết quả có thể vượt quá giới hạn của kiểu int (gây ra lỗi tràn số). Vòng lặp for chạy từ i = 0 đến i < n giúp chúng ta không bỏ sót bất kỳ phần tử nào trong mảng.",
      simpleExplanation: "Tính tổng mảng giống như việc bạn bỏ tiền tiết kiệm vào heo đất mỗi ngày. Mỗi phần tử mảng là số tiền bạn bỏ vào, và biến sum chính là tổng số tiền đang có trong heo đất.",
      whenToUse: "Dùng khi cần tính tổng doanh thu, tính điểm trung bình, hoặc trong bất kỳ bài toán nào yêu cầu thống kê dữ liệu từ một danh sách.",
      commonMistakes: "1. Quên khởi tạo biến sum bằng 0 (biến sẽ mang giá trị rác khiến kết quả sai).\n2. Sử dụng kiểu dữ liệu quá nhỏ (int) dẫn đến tràn số khi mảng có nhiều phần tử lớn.\n3. Vòng lặp chạy sai chỉ số (ví dụ chạy đến i <= n gây lỗi truy cập ngoài mảng).",
      quickTips: "Nếu bạn đang sử dụng C++11 trở lên, bạn có thể dùng vòng lặp for-each: for(int x : a) sum += x; để code trông gọn gàng và hiện đại hơn!",
      steps: [
        { line: 16, explanation: "Khởi tạo biến tích lũy sum bằng 0 với kiểu long long để an toàn." },
        { line: 17, explanation: "Duyệt qua từng phần tử của mảng bằng vòng lặp for." },
        { line: 18, explanation: "Cộng dồn giá trị của phần tử hiện tại vào tổng." }
      ]
    },
    quizzes: generateQuizzes("algo_3", "Tổng mảng"),
    practices: generatePractices("algo_3", "Tổng mảng")
  },
  {
    id: "algo_4",
    title: "Đảo ngược mảng",
    category: "ADVANCED",
    content: {
      story: "Hãy tưởng tượng bạn đang có một hàng binh sĩ đang đứng xếp hàng theo thứ tự từ thấp đến cao. Đột nhiên, vị chỉ huy ra lệnh: 'Quay đằng sau!'. Bây giờ, người đứng cuối hàng lại trở thành người dẫn đầu, và người dẫn đầu lại đứng ở cuối. Trong lập trình, việc đảo ngược một mảng cũng giống như vậy. Đây là một kỹ thuật cơ bản nhưng cực kỳ quan trọng, giúp bạn thay đổi cấu trúc dữ liệu một cách linh hoạt để phục vụ cho các thuật toán phức tạp hơn như kiểm tra chuỗi đối xứng hay giải các bài toán về ngăn xếp.",
      concept: "Đảo ngược mảng (Array Reversal) là quá trình hoán đổi vị trí của các phần tử sao cho phần tử đầu tiên đổi chỗ cho phần tử cuối cùng, phần tử thứ hai đổi chỗ cho phần tử áp chót, và cứ tiếp tục như vậy cho đến khi gặp nhau ở giữa mảng. \nCách thực hiện phổ biến nhất là sử dụng kỹ thuật 'Hai con trỏ' (Two Pointers):\n1. Đặt con trỏ 'left' ở đầu mảng (vị trí 0).\n2. Đặt con trỏ 'right' ở cuối mảng (vị trí n-1).\n3. Khi 'left' còn nhỏ hơn 'right':\n   - Hoán đổi giá trị của a[left] và a[right].\n   - Tăng 'left' lên 1.\n   - Giảm 'right' xuống 1.",
      example: "Mảng ban đầu: [1, 2, 3, 4, 5]\nBước 1: Đổi 1 và 5 -> [5, 2, 3, 4, 1]\nBước 2: Đổi 2 và 4 -> [5, 4, 3, 2, 1]\nKết quả: [5, 4, 3, 2, 1]",
      idea: "Sử dụng hai con trỏ chạy từ hai đầu mảng vào giữa và hoán đổi các cặp phần tử tương ứng. Kỹ thuật này giúp bạn đảo ngược mảng ngay tại chỗ (in-place) mà không cần tốn thêm bộ nhớ để tạo mảng mới, giúp chương trình chạy cực kỳ tối ưu.",
      code: "#include <iostream>\n#include <algorithm>\nusing namespace std;\n\nvoid reverseArray(int a[], int n) {\n    int left = 0, right = n - 1;\n    while (left < right) {\n        swap(a[left], a[right]);\n        left++;\n        right--;\n    }\n}\n\nint main() {\n    int a[] = {1, 2, 3, 4, 5};\n    int n = 5;\n    reverseArray(a, n);\n    for(int i = 0; i < n; i++) cout << a[i] << \" \";\n    return 0;\n}",
      output: "5 4 3 2 1",
      explanation: "Hàm reverseArray sử dụng vòng lặp while với hai biến left và right. Lệnh swap() được dùng để đổi chỗ hai giá trị. Vòng lặp dừng lại khi hai con trỏ gặp nhau hoặc vượt qua nhau ở giữa mảng.",
      simpleExplanation: "Đảo ngược mảng giống như việc bạn lật ngược một xâu chuỗi hạt. Bạn lấy hạt ở đầu bên này đổi chỗ cho hạt ở đầu bên kia, rồi tiến dần vào trong cho đến khi hết chuỗi.",
      whenToUse: "Dùng khi bạn cần đảo ngược thứ tự dữ liệu, chuẩn bị cho các thuật toán xử lý chuỗi, hoặc khi cần duyệt dữ liệu theo chiều ngược lại một cách hiệu quả.",
      commonMistakes: "1. Lặp quá giữa mảng (khiến mảng bị đảo ngược... hai lần và trở về như cũ!).\n2. Sử dụng sai chỉ số cuối mảng (n thay vì n-1).\n3. Quên cập nhật biến left hoặc right dẫn đến vòng lặp vô tận.",
      quickTips: "Trong C++, bạn có thể dùng hàm có sẵn 'reverse(a, a + n)' từ thư viện <algorithm> để đảo ngược mảng cực nhanh chỉ với một dòng code!",
      steps: [
        { line: 6, explanation: "Khởi tạo con trỏ left ở đầu và right ở cuối mảng." },
        { line: 7, explanation: "Vòng lặp chạy khi left vẫn còn đứng trước right." },
        { line: 8, explanation: "Hoán đổi hai phần tử ở vị trí left và right." },
        { line: 9, explanation: "Tiến con trỏ left vào trong và lùi con trỏ right vào trong." }
      ]
    },
    quizzes: [
      {
        id: "algo_4_q1",
        question: "Trong kỹ thuật hai con trỏ để đảo ngược mảng, điều kiện dừng của vòng lặp là gì?",
        options: ["left == right", "left > right", "left >= right", "left < right"],
        answerIndex: 2,
        difficulty: "Medium"
      },
      {
        id: "algo_4_q2",
        question: "Nếu mảng có N phần tử, chỉ số của phần tử cuối cùng là bao nhiêu?",
        options: ["N", "N + 1", "N - 1", "0"],
        answerIndex: 2,
        difficulty: "Easy"
      }
    ],
    practices: [
      {
        id: "algo_4_p1",
        title: "Thực hành: Đảo ngược mảng số nguyên",
        difficulty: "Medium",
        description: "Nhập vào số nguyên n và mảng a gồm n phần tử. Hãy đảo ngược mảng đó và in kết quả ra màn hình.",
        template: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for(int i = 0; i < n; i++) cin >> a[i];\n    \n    // Viết code đảo ngược mảng ở đây\n    \n    for(int i = 0; i < n; i++) cout << a[i] << \" \";\n    return 0;\n}",
        testCases: [
          { input: "5\n1 2 3 4 5", expectedOutput: "5 4 3 2 1 " },
          { input: "4\n10 20 30 40", expectedOutput: "40 30 20 10 " }
        ],
        solution: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for(int i = 0; i < n; i++) cin >> a[i];\n    reverse(a.begin(), a.end());\n    for(int i = 0; i < n; i++) cout << a[i] << \" \";\n    return 0;\n}",
        hint: "Bạn có thể dùng hàm reverse(a.begin(), a.end()) hoặc tự viết vòng lặp hoán đổi."
      }
    ]
  },
  {
    id: "algo_5",
    title: "Kiểm tra Chuỗi đối xứng (Palindrome)",
    category: "ADVANCED",
    content: {
      story: "Trong một thư viện cổ, có những cuốn sách ma thuật mà tiêu đề của chúng dù đọc xuôi hay đọc ngược đều hoàn toàn giống nhau (ví dụ: 'RADAR', 'LEVEL'). Những từ này được gọi là Palindrome. Nhiệm vụ của bạn là viết một chương trình để xác định xem một từ hoặc một dãy số có phải là báu vật Palindrome hay không. Kỹ thuật này được ứng dụng rộng rãi trong xử lý ngôn ngữ tự nhiên, sinh học phân tử (phân tích chuỗi DNA) và bảo mật dữ liệu.",
      concept: "Một chuỗi được gọi là Palindrome nếu nó giống hệt nhau khi đọc từ trái sang phải và từ phải sang trái. \n\nCác phương pháp kiểm tra:\n1. **Phương pháp Hai con trỏ (Tối ưu):** So sánh ký tự đầu với ký tự cuối, ký tự thứ hai với ký tự áp chót... Nếu có bất kỳ cặp nào khác nhau, chuỗi không phải Palindrome.\n2. **Phương pháp Đảo ngược chuỗi:** Tạo một bản sao đảo ngược của chuỗi ban đầu và so sánh hai chuỗi với nhau.",
      example: "Chuỗi: 'RACECAR'\n- So sánh ký tự 0 ('R') và 6 ('R') -> Giống\n- So sánh ký tự 1 ('A') và 5 ('A') -> Giống\n- So sánh ký tự 2 ('C') và 4 ('C') -> Giống\n- Ký tự 3 ('E') ở giữa -> Kết luận: Palindrome!",
      idea: "Sử dụng hai con trỏ bắt đầu từ hai đầu chuỗi và di chuyển dần vào giữa. Tại mỗi bước, kiểm tra xem hai ký tự tại vị trí con trỏ có giống nhau không. Nếu tất cả các cặp đều khớp, đó là chuỗi đối xứng.",
      code: "// Ví dụ 1: Dùng Hai con trỏ (Hiệu quả nhất)\n#include <iostream>\n#include <string>\nusing namespace std;\n\nbool isPalindrome(string s) {\n    int left = 0, right = s.length() - 1;\n    while (left < right) {\n        if (s[left] != s[right]) return false;\n        left++;\n        right--;\n    }\n    return true;\n}\n\n// Ví dụ 2: Dùng hàm đảo ngược chuỗi\nbool isPalindromeSimple(string s) {\n    string rev = s;\n    reverse(rev.begin(), rev.end());\n    return s == rev;\n}\n\nint main() {\n    string test = \"radar\";\n    if (isPalindrome(test)) \n        cout << test << \" là chuỗi đối xứng!\";\n    else \n        cout << test << \" KHÔNG phải chuỗi đối xứng!\";\n    return 0;\n}",
      output: "radar là chuỗi đối xứng!",
      explanation: "Trong ví dụ trên:\n- **Hàm isPalindrome:** Duyệt từ hai đầu vào giữa. Chỉ cần một cặp ký tự không khớp (`s[left] != s[right]`), hàm sẽ trả về `false` ngay lập tức (Early Return). Nếu duyệt hết mà không thấy lỗi, trả về `true`.\n- **Hàm isPalindromeSimple:** Tạo một chuỗi `rev` là bản sao của `s`, sau đó đảo ngược `rev`. Cuối cùng so sánh `s` và `rev`. Cách này dễ hiểu nhưng tốn thêm bộ nhớ để lưu chuỗi đảo ngược.\n- **Lưu ý:** Palindrome thường không phân biệt chữ hoa chữ thường (A == a). Trong thực tế, bạn nên chuyển chuỗi về cùng một dạng (hoa hoặc thường) trước khi kiểm tra.",
      simpleExplanation: "Kiểm tra Palindrome giống như việc bạn gập một tờ giấy có viết chữ lại ở chính giữa. Nếu các chữ cái ở hai nửa đè khít lên nhau hoàn toàn, đó là chuỗi đối xứng.",
      whenToUse: "Dùng trong các bài toán xử lý văn bản, kiểm tra tính hợp lệ của dữ liệu, hoặc trong các cuộc thi lập trình khi cần xác định tính đối xứng của dãy số/chuỗi.",
      commonMistakes: "1. Không xử lý khoảng trắng hoặc chữ hoa/thường.\n2. Chỉ số mảng chạy quá giới hạn (vượt quá độ dài chuỗi).\n3. Nhầm lẫn giữa độ dài chuỗi (length) và chỉ số cuối cùng (length - 1).",
      quickTips: "Bạn có thể dùng hàm `tolower()` hoặc `toupper()` để chuẩn hóa ký tự trước khi so sánh để tránh lỗi phân biệt hoa thường!",
      steps: [
        { line: 7, explanation: "Lấy độ dài chuỗi và đặt con trỏ ở hai đầu." },
        { line: 9, explanation: "Nếu hai ký tự khác nhau, kết luận ngay là không đối xứng." },
        { line: 10, explanation: "Di chuyển hai con trỏ xích lại gần nhau." },
        { line: 13, explanation: "Nếu đã kiểm tra hết các cặp mà không thấy khác biệt, trả về true." }
      ]
    },
    quizzes: [],
    practices: [
      {
        id: "algo_5_p1",
        title: "Thực hành: Kiểm tra Palindrome",
        difficulty: "Hard",
        description: "Cài đặt thuật toán Kiểm tra Palindrome.",
        template: "// Viết code của bạn ở đây\n#include <iostream>\nusing namespace std;\nint main() {\n  // TODO\n  return 0;\n}",
        testCases: [
          { input: "1", expectedOutput: "1" }
        ]
      }
    ]
  },
  {
    id: "algo_6",
    title: "Đếm số nguyên âm (Count Vowels)",
    category: "ALGORITHM",
    content: {
      story: "Bạn là một nhà ngôn ngữ học đang phân tích các bài thơ cổ. Bạn nhận thấy rằng các nguyên âm (a, e, i, o, u) thường mang lại âm hưởng nhẹ nhàng cho câu thơ. Để thống kê phong cách của các tác giả, bạn cần đếm xem trong mỗi câu thơ có bao nhiêu nguyên âm. Bạn đi qua từng chữ cái, nếu gặp một trong năm 'người bạn' nguyên âm này, bạn sẽ đánh dấu một gạch vào sổ tay của mình.",
      concept: "Đếm số nguyên âm là bài toán duyệt chuỗi cơ bản. Chúng ta kiểm tra từng ký tự trong chuỗi, nếu ký tự đó thuộc tập hợp {a, e, i, o, u} (cả hoa và thường), ta sẽ tăng biến đếm lên 1. Việc này giúp rèn luyện kỹ năng duyệt chuỗi và sử dụng các câu lệnh điều kiện.",
      example: "Cho chuỗi: 'Hello World'.\nCác nguyên âm là: e, o, o.\nTổng cộng: 3.",
      idea: "Sử dụng một vòng lặp for để duyệt qua từng ký tự của chuỗi. Với mỗi ký tự, ta chuyển nó về dạng chữ thường (để không phải so sánh cả 'A' và 'a') rồi kiểm tra xem nó có phải là một trong 5 nguyên âm hay không. Nếu đúng, tăng biến count lên 1.",
      code: "#include <iostream>\n#include <string>\n#include <cctype> // Thu vien cho ham tolower()\nusing namespace std;\n\nint main() {\n    string s;\n    cout << \"Nhap mot chuoi bat ky: \";\n    getline(cin, s); // Dung getline de nhap ca chuoi co khoang trang\n\n    int count = 0;\n    for (int i = 0; i < s.length(); i++) {\n        char c = tolower(s[i]); // Chuyen ve chu thuong de de so sanh\n        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {\n            count++;\n        }\n    }\n\n    cout << \"So luong nguyen am trong chuoi la: \" << count << endl;\n\n    return 0;\n}",
      output: "Nhap mot chuoi bat ky: Lap trinh C++\nSo luong nguyen am trong chuoi la: 2",
      explanation: "Trong chương trình này, chúng ta sử dụng hàm getline(cin, s) để có thể nhập được cả những chuỗi có chứa dấu cách (nếu dùng cin >> s thì nó sẽ dừng lại ở dấu cách đầu tiên). Hướng dẫn khai báo: char c = tolower(s[i]); Việc sử dụng hàm tolower() giúp mã nguồn gọn gàng hơn vì chúng ta chỉ cần kiểm tra các ký tự thường 'a', 'e', 'i', 'o', 'u' mà không cần lo lắng người dùng nhập chữ hoa hay chữ thường. Vòng lặp chạy từ 0 đến s.length() - 1 để đảm bảo kiểm tra mọi ký tự trong chuỗi.",
      simpleExplanation: "Đếm nguyên âm giống như việc bạn đi nhặt những viên sỏi màu đỏ trong một túi sỏi nhiều màu. Bạn thò tay lấy từng viên ra, nếu thấy màu đỏ thì bỏ vào túi riêng và đếm 1, 2, 3...",
      whenToUse: "Dùng trong các bài toán xử lý văn bản, nén dữ liệu, hoặc khi cần phân tích tần suất xuất hiện của các loại ký tự trong ngôn ngữ tự nhiên.",
      commonMistakes: "1. Quên kiểm tra cả chữ hoa và chữ thường (dẫn đến đếm thiếu).\n2. Sử dụng cin >> s thay vì getline khiến chuỗi bị cắt ngắn nếu có dấu cách.\n3. Nhầm lẫn các ký tự khác (như 'y') là nguyên âm trong tiếng Anh (tùy ngữ cảnh).",
      quickTips: "Bạn có thể tạo một chuỗi mẫu 'aeiou' và dùng hàm find() để kiểm tra xem ký tự hiện tại có nằm trong chuỗi mẫu đó không, giúp code trông chuyên nghiệp hơn!",
      steps: [
        { line: 9, explanation: "Sử dụng getline để nhập toàn bộ dòng văn bản bao gồm cả khoảng trắng." },
        { line: 13, explanation: "Chuyển ký tự hiện tại về chữ thường để đơn giản hóa việc so sánh." },
        { line: 14, explanation: "Kiểm tra xem ký tự có thuộc danh sách 5 nguyên âm cơ bản hay không." }
      ]
    },
    quizzes: generateQuizzes("algo_6", "Đếm số nguyên âm"),
    practices: generatePractices("algo_6", "Đếm số nguyên âm")
  },
  {
    id: "algo_7",
    title: "Độ dài chuỗi (String Length)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang đo chiều dài của một cây cầu bằng cách đi từng bước một từ đầu cầu bên này sang đầu cầu bên kia. Mỗi bước chân bạn đếm: 1, 2, 3... cho đến khi bạn bước hụt chân vào khoảng không (kết thúc cây cầu). Trong lập trình C cổ điển, một chuỗi ký tự kết thúc bằng một ký tự đặc biệt gọi là 'null terminator' (\\0). Việc tính độ dài chuỗi chính là việc đếm xem có bao nhiêu ký tự trước khi gặp ký tự kết thúc này.",
      concept: "Tính độ dài chuỗi mà không dùng hàm length() hay size() giúp chúng ta hiểu sâu hơn về cách chuỗi được lưu trữ trong bộ nhớ. Chúng ta sử dụng một vòng lặp để duyệt qua các ký tự cho đến khi gặp ký tự kết thúc chuỗi (\\0).",
      example: "Cho chuỗi: 'C++'.\nKý tự 0: 'C'\nKý tự 1: '+'\nKý tự 2: '+'\nKý tự 3: '\\0' (Dừng lại)\nĐộ dài: 3.",
      idea: "Sử dụng một biến đếm khởi tạo bằng 0. Dùng vòng lặp while để kiểm tra ký tự tại vị trí 'đếm'. Nếu ký tự đó khác '\\0', ta tăng biến đếm lên 1 và tiếp tục. Khi gặp '\\0', vòng lặp dừng lại và biến đếm chính là độ dài của chuỗi.",
      code: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    cout << \"Nhap mot chuoi: \";\n    getline(cin, s);\n\n    int length = 0;\n    // Duyet qua tung ky tu cho den khi het chuoi\n    // Trong C++, s[length] se tra ve ky tu tai vi tri do\n    while (s[length] != '\\0') {\n        length++;\n    }\n\n    cout << \"Do dai cua chuoi (tu tinh) la: \" << length << endl;\n    cout << \"Do dai dung ham length() la: \" << s.length() << endl;\n\n    return 0;\n}",
      output: "Nhap mot chuoi: Hello\nDo dai cua chuoi (tu tinh) la: 5\nDo dai dung ham length() la: 5",
      explanation: "Trong C++, mặc dù lớp string cung cấp sẵn hàm length(), nhưng việc tự viết lại giúp bạn hiểu về cấu trúc mảng ký tự. Hướng dẫn khai báo: while (s[length] != '\\0'); Ký tự '\\0' là một ký tự không hiển thị, dùng để đánh dấu điểm kết thúc của một chuỗi trong bộ nhớ. Khi vòng lặp chạy, biến 'length' vừa đóng vai trò là chỉ số để truy cập phần tử, vừa là biến đếm số lượng ký tự đã đi qua.",
      simpleExplanation: "Tính độ dài chuỗi giống như việc bạn đếm số toa tàu. Bạn đi từ toa đầu tiên, cứ thấy có toa thì đếm thêm 1, cho đến khi thấy đường ray trống phía sau thì dừng lại.",
      whenToUse: "Dùng khi bạn làm việc với các hệ thống cũ (ngôn ngữ C), khi cần tối ưu hóa hiệu suất hoặc khi muốn tự xây dựng các thư viện xử lý chuỗi riêng.",
      commonMistakes: "1. Quên ký tự kết thúc '\\0' dẫn đến vòng lặp vô tận hoặc truy cập vùng nhớ rác.\n2. Đếm thừa ký tự '\\0' vào độ dài (độ dài đúng không bao gồm '\\0').\n3. Nhầm lẫn giữa chỉ số (index) và độ dài (length = index cuối + 1).",
      quickTips: "Trong thực tế, hãy luôn ưu tiên dùng s.length() hoặc s.size() vì chúng đã được tối ưu hóa cực tốt và an toàn hơn việc tự đếm thủ công!",
      steps: [
        { line: 10, explanation: "Khởi tạo biến length bằng 0 để bắt đầu đếm từ ký tự đầu tiên." },
        { line: 13, explanation: "Vòng lặp tiếp tục chừng nào ký tự tại vị trí hiện tại chưa phải là ký tự kết thúc." },
        { line: 14, explanation: "Tăng biến đếm để chuyển sang ký tự tiếp theo." }
      ]
    },
    quizzes: generateQuizzes("algo_7", "Độ dài chuỗi"),
    practices: generatePractices("algo_7", "Độ dài chuỗi")
  },
  {
    id: "algo_8",
    title: "Tìm kiếm tuyến tính (Linear Search)",
    category: "ALGORITHM",
    content: {
      story: "Bạn đang tìm chiếc chìa khóa nhà trong một chiếc túi xách lộn xộn. Bạn không biết nó nằm ở đâu, nên bạn đành phải thò tay vào và lôi từng món đồ ra một: ví tiền, điện thoại, thỏi son... Bạn cứ tìm như vậy cho đến khi chạm tay vào chiếc chìa khóa thì dừng lại. Nếu lôi hết đồ ra mà vẫn không thấy, nghĩa là chìa khóa không có trong túi. Đây là cách tìm kiếm đơn giản nhất nhưng cũng kiên trì nhất.",
      concept: "Tìm kiếm tuyến tính (Linear Search) là thuật toán tìm kiếm đơn giản nhất. Nó duyệt qua từng phần tử của mảng từ đầu đến cuối và so sánh với giá trị cần tìm. Nếu tìm thấy, nó trả về vị trí của phần tử đó. Nếu duyệt hết mảng mà không thấy, nó kết luận phần tử không tồn tại.",
      example: "Cho mảng A = [10, 20, 30, 40, 50], tìm X = 30.\nBước 1: A[0]=10 (Sai)\nBước 2: A[1]=20 (Sai)\nBước 3: A[2]=30 (Đúng!)\nKết quả: Tìm thấy tại index 2.",
      idea: "Sử dụng một vòng lặp for chạy từ đầu đến cuối mảng. Trong mỗi bước, so sánh phần tử hiện tại với giá trị mục tiêu (target). Nếu bằng nhau, lưu lại vị trí và dùng lệnh break để thoát vòng lặp ngay lập tức nhằm tiết kiệm thời gian.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, target;\n    cout << \"Nhap so luong phan tu: \";\n    cin >> n;\n\n    vector<int> a(n);\n    cout << \"Nhap cac phan tu cua mang: \";\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    cout << \"Nhap gia tri can tim: \";\n    cin >> target;\n\n    int found_index = -1; // Mac dinh la -1 (khong tim thay)\n    for (int i = 0; i < n; i++) {\n        if (a[i] == target) {\n            found_index = i;\n            break; // Tim thay roi thi dung lai luon\n        }\n    }\n\n    if (found_index != -1) {\n        cout << \"Tim thay \" << target << \" tai vi tri (index): \" << found_index << endl;\n    } else {\n        cout << \"Khong tim thay \" << target << \" trong mang.\" << endl;\n    }\n\n    return 0;\n}",
      output: "Nhap so luong phan tu: 5\nNhap cac phan tu cua mang: 10 20 30 40 50\nNhap gia tri can tim: 30\nTim thay 30 tai vi tri (index): 2",
      explanation: "Trong thuật toán này, chúng ta khởi tạo biến found_index = -1. Đây là một kỹ thuật phổ biến: nếu sau khi kết thúc vòng lặp mà found_index vẫn là -1, ta biết chắc chắn không tìm thấy phần tử. Hướng dẫn khai báo: if (a[i] == target) break; Lệnh break cực kỳ quan trọng vì nếu mảng có 1 triệu phần tử và bạn tìm thấy ở ngay vị trí thứ 2, bạn không cần phải tốn công kiểm tra 999,998 phần tử còn lại nữa.",
      simpleExplanation: "Tìm kiếm tuyến tính giống như việc bạn đi tìm một người bạn trong một hàng dài. Bạn đi từ đầu hàng, nhìn mặt từng người một, cho đến khi thấy đúng người bạn cần tìm thì dừng lại.",
      whenToUse: "Dùng cho các mảng nhỏ, mảng chưa được sắp xếp, hoặc khi bạn chỉ cần tìm kiếm một vài lần và không muốn tốn công sắp xếp mảng trước.",
      commonMistakes: "1. Quên lệnh break khiến chương trình chạy chậm hơn mức cần thiết.\n2. Không xử lý trường hợp không tìm thấy phần tử.\n3. Nhầm lẫn giữa giá trị phần tử (a[i]) và vị trí phần tử (i).",
      quickTips: "Nếu mảng đã được sắp xếp, hãy cân nhắc sử dụng Tìm kiếm nhị phân (Binary Search) để đạt tốc độ nhanh hơn gấp nhiều lần!",
      steps: [
        { line: 17, explanation: "Khởi tạo biến found_index bằng -1 để đánh dấu trạng thái 'chưa tìm thấy'." },
        { line: 19, explanation: "So sánh phần tử hiện tại với giá trị cần tìm." },
        { line: 21, explanation: "Thoát vòng lặp ngay lập tức khi đã tìm thấy kết quả." }
      ]
    },
    quizzes: generateQuizzes("algo_8", "Tìm kiếm tuyến tính"),
    practices: generatePractices("algo_8", "Tìm kiếm tuyến tính")
  },
  {
    id: "algo_9",
    title: "Giai thừa (Factorial)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang xếp một hàng gồm N người bạn. Bạn muốn biết có bao nhiêu cách khác nhau để sắp xếp họ. Với 1 người, chỉ có 1 cách. Với 2 người, có 2 cách (A-B hoặc B-A). Với 3 người, có 6 cách (3 x 2 x 1). Con số này tăng lên cực kỳ nhanh chóng! Giai thừa của N (ký hiệu là N!) chính là tích của tất cả các số nguyên dương từ 1 đến N. Nó giúp chúng ta hiểu được sự bùng nổ của các khả năng trong toán học và lập trình.",
      concept: "Giai thừa là một phép toán cơ bản trong toán học tổ hợp. N! = 1 * 2 * 3 * ... * N. Trong lập trình, chúng ta có thể tính giai thừa bằng cách sử dụng vòng lặp (khử đệ quy) hoặc sử dụng hàm đệ quy. Lưu ý rằng giai thừa tăng rất nhanh, nên cần sử dụng kiểu dữ liệu lớn như long long.",
      example: "Cho N = 5.\n5! = 1 * 2 * 3 * 4 * 5 = 120.",
      idea: "Sử dụng một biến tích lũy (factorial) khởi tạo bằng 1. Dùng vòng lặp for chạy từ 1 đến N, trong mỗi bước nhân biến tích lũy với giá trị hiện tại của vòng lặp. Kết quả cuối cùng chính là giai thừa cần tìm.",
      code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cout << \"Nhap mot so nguyen duong n: \";\n    cin >> n;\n\n    if (n < 0) {\n        cout << \"Khong tinh duoc giai thua cua so am!\" << endl;\n    } else {\n        long long factorial = 1;\n        for (int i = 1; i <= n; i++) {\n            factorial *= i;\n        }\n        cout << n << \"! = \" << factorial << endl;\n    }\n\n    return 0;\n}",
      output: "Nhap mot so nguyen duong n: 5\n5! = 120",
      explanation: "Trong bài toán này, chúng ta cần đặc biệt lưu ý đến kiểu dữ liệu. Hướng dẫn khai báo: long long factorial = 1; Vì giai thừa tăng rất nhanh (ví dụ 20! đã vượt quá giới hạn của kiểu int), nên dùng long long là bắt buộc để tránh lỗi tràn số. Vòng lặp for bắt đầu từ 1 và kết thúc tại n để thực hiện phép nhân dồn.",
      simpleExplanation: "Tính giai thừa giống như việc bạn nhân dồn các con số lại với nhau. Bạn bắt đầu với số 1, sau đó nhân với 2, rồi nhân tiếp với 3... cho đến khi chạm tới con số mục tiêu.",
      whenToUse: "Dùng trong các bài toán về xác suất, tổ hợp, hoán vị, hoặc khi cần tính toán các chuỗi số học phức tạp.",
      commonMistakes: "1. Khởi tạo biến tích lũy bằng 0 (khiến kết quả luôn bằng 0).\n2. Sử dụng kiểu dữ liệu int cho kết quả (gây tràn số với n > 12).\n3. Không xử lý trường hợp n = 0 (0! = 1).",
      quickTips: "Giai thừa của 0 (0!) luôn bằng 1. Đây là một quy ước toán học quan trọng mà bạn cần nhớ khi lập trình!",
      steps: [
        { line: 12, explanation: "Sử dụng kiểu long long để lưu trữ kết quả lớn." },
        { line: 13, explanation: "Vòng lặp thực hiện phép nhân dồn từ 1 đến n." },
        { line: 14, explanation: "Cập nhật giá trị giai thừa sau mỗi bước nhân." }
      ]
    },
    quizzes: generateQuizzes("algo_9", "Giai thừa"),
    practices: generatePractices("algo_9", "Giai thừa")
  },
  {
    id: "algo_10",
    title: "Dãy Fibonacci",
    category: "ALGORITHM",
    content: {
      story: "Dãy Fibonacci là một bản nhạc của tự nhiên. Nó bắt đầu bằng hai số 0 và 1, và mỗi số tiếp theo là tổng của hai số ngay trước nó: 0, 1, 1, 2, 3, 5, 8, 13... Bạn có thể tìm thấy dãy số này trong cách sắp xếp các cánh hoa, vỏ ốc, hay thậm chí là các thiên hà xa xôi. Trong lập trình, việc tìm số Fibonacci thứ N là một bài toán kinh điển để luyện tập về vòng lặp và tối ưu hóa bộ nhớ.",
      concept: "Dãy Fibonacci được định nghĩa: F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2). Chúng ta có thể tính số Fibonacci thứ N bằng cách sử dụng một mảng để lưu trữ các giá trị đã tính, hoặc chỉ cần dùng 3 biến để tiết kiệm bộ nhớ.",
      example: "Tìm số Fibonacci thứ 5.\nF(0)=0, F(1)=1\nF(2)=0+1=1\nF(3)=1+1=2\nF(4)=1+2=3\nF(5)=2+3=5.\nKết quả: 5.",
      idea: "Sử dụng hai biến (a và b) để lưu giữ hai số Fibonacci gần nhất. Dùng một vòng lặp chạy từ 2 đến N. Trong mỗi bước, tính số tiếp theo bằng tổng của a và b, sau đó cập nhật lại a và b để chuẩn bị cho bước kế tiếp.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cout << \"Ban muon tim so Fibonacci thu may? \";\n    cin >> n;\n\n    if (n < 0) {\n        cout << \"Vui long nhap so khong am.\" << endl;\n    } else if (n == 0) {\n        cout << \"F(0) = 0\" << endl;\n    } else if (n == 1) {\n        cout << \"F(1) = 1\" << endl;\n    } else {\n        long long a = 0, b = 1, next;\n        for (int i = 2; i <= n; i++) {\n            next = a + b;\n            a = b;\n            b = next;\n        }\n        cout << \"F(\" << n << \") = \" << b << endl;\n    }\n\n    return 0;\n}",
      output: "Ban muon tim so Fibonacci thu may? 10\nF(10) = 55",
      explanation: "Trong chương trình này, chúng ta sử dụng phương pháp tối ưu bộ nhớ. Thay vì dùng mảng, chúng ta chỉ dùng 3 biến a, b và next. Hướng dẫn khai báo: long long a = 0, b = 1; Việc sử dụng kiểu long long là cần thiết vì dãy Fibonacci tăng cực nhanh (số thứ 50 đã vượt quá giới hạn của kiểu int). Vòng lặp giúp chúng ta 'cuộn' các giá trị lên phía trước cho đến khi đạt tới vị trí thứ n.",
      simpleExplanation: "Dãy Fibonacci giống như việc bạn xây một bức tường gạch. Mỗi viên gạch mới có độ dài bằng tổng độ dài của hai viên gạch ngay phía dưới nó.",
      whenToUse: "Dùng trong các bài toán về quy hoạch động, phân tích tài chính, hoặc khi cần mô phỏng các hiện tượng tăng trưởng trong tự nhiên.",
      commonMistakes: "1. Sử dụng đệ quy thuần túy cho n lớn (gây lỗi chạy quá lâu hoặc tràn ngăn xếp).\n2. Quên xử lý các trường hợp cơ bản n=0 và n=1.\n3. Sử dụng kiểu dữ liệu int dẫn đến sai kết quả khi n > 46.",
      quickTips: "Tỷ số giữa hai số Fibonacci liên tiếp tiến dần tới 'Tỷ lệ vàng' (khoảng 1.618), một con số xuất hiện rất nhiều trong nghệ thuật và kiến trúc!",
      steps: [
        { line: 15, explanation: "Khởi tạo hai số đầu tiên của dãy Fibonacci." },
        { line: 16, explanation: "Vòng lặp tính toán từ số thứ 2 đến số thứ n." },
        { line: 17, explanation: "Cộng hai số trước đó để được số hiện tại." }
      ]
    },
    quizzes: generateQuizzes("algo_10", "Dãy Fibonacci"),
    practices: generatePractices("algo_10", "Dãy Fibonacci")
  },
  {
    id: "algo_11",
    title: "Kiểm tra số nguyên tố (Prime Check)",
    category: "ALGORITHM",
    content: {
      story: "Số nguyên tố là những 'nguyên tử' của thế giới số học. Chúng cô đơn và kiêu hãnh, chỉ chia hết cho chính mình và số 1. Để kiểm tra một số có phải là số nguyên tố hay không, bạn giống như một thám tử đang đi tìm xem có bất kỳ 'kẻ xâm nhập' nào (ước số) có thể chia hết được số đó hay không. Nếu bạn tìm khắp nơi từ 2 đến căn bậc hai của số đó mà không thấy ai, thì xin chúc mừng, bạn đã tìm thấy một số nguyên tố thực thụ!",
      concept: "Số nguyên tố là số tự nhiên lớn hơn 1 và chỉ có hai ước là 1 và chính nó. Thuật toán tối ưu nhất để kiểm tra là duyệt từ 2 đến căn bậc hai của N. Nếu N chia hết cho bất kỳ số nào trong khoảng này, N không phải là số nguyên tố.",
      example: "Kiểm tra số 17.\nCăn bậc hai của 17 khoảng 4.1.\nThử chia cho 2, 3, 4: Đều không chia hết.\nKết quả: 17 là số nguyên tố.",
      idea: "Viết một hàm trả về giá trị boolean. Đầu tiên loại bỏ các số nhỏ hơn 2. Sau đó dùng vòng lặp chạy từ 2 đến sqrt(n). Nếu n chia hết cho bất kỳ số i nào (n % i == 0), ta trả về false ngay lập tức. Nếu thoát khỏi vòng lặp mà không tìm thấy ước nào, trả về true.",
      code: "#include <iostream>\n#include <cmath> // Thu vien cho ham sqrt()\nusing namespace std;\n\nbool isPrime(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i <= sqrt(n); i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n\nint main() {\n    int n;\n    cout << \"Nhap mot so nguyen: \";\n    cin >> n;\n\n    if (isPrime(n)) {\n        cout << n << \" la so nguyen to.\" << endl;\n    } else {\n        cout << n << \" khong phai la so nguyen to.\" << endl;\n    }\n\n    return 0;\n}",
      output: "Nhap mot so nguyen: 17\n17 la so nguyen to.",
      explanation: "Trong thuật toán này, việc duyệt đến sqrt(n) là một sự tối ưu hóa cực kỳ quan trọng. Hướng dẫn khai báo: for (int i = 2; i <= sqrt(n); i++); Lý do là nếu n có một ước lớn hơn sqrt(n), thì chắc chắn nó phải có một ước khác nhỏ hơn sqrt(n). Việc này giúp giảm số lần lặp từ n xuống còn căn bậc hai của n, giúp chương trình chạy nhanh hơn rất nhiều với các số lớn.",
      simpleExplanation: "Kiểm tra số nguyên tố giống như việc bạn thử khóa một cánh cửa. Bạn thử tất cả các chìa khóa từ số 2 trở đi. Nếu không có chìa nào mở được, cánh cửa đó là 'nguyên tố' (bất khả xâm phạm).",
      whenToUse: "Dùng trong các thuật toán mã hóa (như RSA), kiểm tra tính hợp lệ của dữ liệu, hoặc trong các bài toán lý thuyết số.",
      commonMistakes: "1. Quên trường hợp n < 2 (0 và 1 không phải là số nguyên tố).\n2. Duyệt vòng lặp đến n thay vì sqrt(n) (gây lãng phí thời gian).\n3. Sai điều kiện dừng trong vòng lặp (dùng < thay vì <= sqrt(n)).",
      quickTips: "Số 2 là số nguyên tố duy nhất là số chẵn. Tất cả các số nguyên tố khác đều là số lẻ!",
      steps: [
        { line: 6, explanation: "Loại bỏ các số nhỏ hơn 2 vì chúng không phải số nguyên tố." },
        { line: 7, explanation: "Duyệt từ 2 đến căn bậc hai của n để tìm ước số." },
        { line: 8, explanation: "Nếu tìm thấy ước số, kết luận ngay không phải số nguyên tố." }
      ]
    },
    quizzes: generateQuizzes("algo_11", "Kiểm tra số nguyên tố"),
    practices: generatePractices("algo_11", "Kiểm tra số nguyên tố")
  },
  {
    id: "algo_12",
    title: "Ước chung lớn nhất (GCD)",
    category: "ALGORITHM",
    content: {
      story: "Bạn có hai tấm vải dài 12m và 18m. Bạn muốn cắt chúng thành những mảnh nhỏ có độ dài bằng nhau sao cho không có mảnh nào bị thừa và độ dài mỗi mảnh là lớn nhất có thể. Con số bạn đang tìm chính là Ước chung lớn nhất (GCD). Thuật toán Euclid cổ điển dạy chúng ta rằng: thay vì tìm kiếm vất vả, hãy lấy số lớn trừ đi số bé (hoặc lấy dư), con số cuối cùng còn lại chính là báu vật mà bạn tìm kiếm.",
      concept: "Ước chung lớn nhất (Greatest Common Divisor - GCD) của hai số a và b là số lớn nhất mà cả a và b đều chia hết. Thuật toán Euclid dựa trên nguyên lý: GCD(a, b) = GCD(b, a % b). Quá trình này lặp lại cho đến khi số dư bằng 0.",
      example: "Tìm GCD(12, 18).\n18 % 12 = 6\n12 % 6 = 0\nKết quả: 6.",
      idea: "Sử dụng hàm đệ quy hoặc vòng lặp. Trong mỗi bước, ta thay thế (a, b) bằng (b, a % b). Khi b trở thành 0, giá trị của a chính là GCD cần tìm. Đây là một thuật toán cực kỳ hiệu quả với độ phức tạp thời gian rất thấp.",
      code: "#include <iostream>\nusing namespace std;\n\n// Thuat toan Euclid dung de quy\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\nint main() {\n    int a, b;\n    cout << \"Nhap hai so nguyen a va b: \";\n    cin >> a >> b;\n\n    cout << \"Uoc chung lon nhat cua \" << a << \" va \" << b << \" la: \" << gcd(a, b) << endl;\n\n    return 0;\n}",
      output: "Nhap hai so nguyen a va b: 12 18\nUoc chung lon nhat cua 12 va 18 la: 6",
      explanation: "Thuật toán Euclid là một trong những thuật toán lâu đời nhất và vẫn còn được sử dụng rộng rãi. Hướng dẫn khai báo: return gcd(b, a % b); Phép toán chia lấy dư (%) giúp chúng ta thu nhỏ các con số một cách nhanh chóng. Thuật toán này sẽ dừng lại khi một trong hai số bằng 0, và số còn lại chính là ước chung lớn nhất của cặp số ban đầu.",
      simpleExplanation: "Tìm GCD giống như việc bạn rút gọn phân số. Bạn tìm con số lớn nhất có thể chia cả tử và mẫu để phân số trở nên đơn giản nhất.",
      whenToUse: "Dùng trong các bài toán về phân số, mật mã học, lý thuyết số, hoặc khi cần tìm chu kỳ lặp lại của các sự kiện.",
      commonMistakes: "1. Không xử lý trường hợp một trong hai số bằng 0.\n2. Nhầm lẫn giữa GCD (Ước chung lớn nhất) và BCNN (Bội chung nhỏ nhất).\n3. Sử dụng vòng lặp trừ dần (a = a - b) thay vì chia dư (a % b) sẽ rất chậm nếu hai số chênh lệch lớn.",
      quickTips: "Bạn có thể tìm Bội chung nhỏ nhất (BCNN) bằng công thức: BCNN(a, b) = (a * b) / GCD(a, b)!",
      steps: [
        { line: 6, explanation: "Điều kiện dừng: Nếu số thứ hai bằng 0, số thứ nhất là GCD." },
        { line: 7, explanation: "Gọi đệ quy với số thứ hai và phần dư của phép chia." }
      ]
    },
    quizzes: generateQuizzes("algo_12", "Ước chung lớn nhất (GCD)"),
    practices: generatePractices("algo_12", "Ước chung lớn nhất (GCD)")
  },
  {
    id: "algo_13",
    title: "Bội chung nhỏ nhất (LCM)",
    category: "ALGORITHM",
    content: {
      story: "Bạn và người bạn của mình cùng đi chạy bộ tại một sân vận động hình tròn. Bạn chạy hết một vòng trong 12 phút, còn bạn của bạn chạy hết một vòng trong 18 phút. Cả hai cùng xuất phát tại một vạch. Bạn tự hỏi: 'Sau bao nhiêu phút thì cả hai lại cùng gặp nhau tại vạch xuất phát một lần nữa?'. Con số đó chính là Bội chung nhỏ nhất (LCM). Nó là khoảng thời gian ngắn nhất mà cả hai chu kỳ lặp lại cùng một lúc.",
      concept: "Bội chung nhỏ nhất (Least Common Multiple - LCM) của hai số a và b là số nguyên dương nhỏ nhất chia hết cho cả a và b. Cách hiệu quả nhất để tính LCM là dựa vào GCD: LCM(a, b) = (a * b) / GCD(a, b). Việc này giúp tránh phải duyệt qua từng bội số một cách thủ công.",
      example: "Tìm LCM(12, 18).\nBước 1: Tìm GCD(12, 18) = 6.\nBước 2: LCM = (12 * 18) / 6 = 36.\nKết quả: 36.",
      idea: "Sử dụng thuật toán Euclid để tìm GCD trước. Sau đó áp dụng công thức LCM = (a * b) / GCD. Lưu ý: Để tránh tràn số khi nhân a * b, ta nên thực hiện phép chia trước: (a / GCD) * b.",
      code: "#include <iostream>\nusing namespace std;\n\nlong long gcd(long long a, long long b) {\n    while (b) {\n        a %= b;\n        swap(a, b);\n    }\n    return a;\n}\n\nlong long lcm(long long a, long long b) {\n    if (a == 0 || b == 0) return 0;\n    // Chia truoc khi nhan de tranh tran so\n    return (a / gcd(a, b)) * b;\n}\n\nint main() {\n    long long a, b;\n    cout << \"Nhap hai so a va b: \";\n    cin >> a >> b;\n    cout << \"Boi chung nho nhat la: \" << lcm(a, b) << endl;\n    return 0;\n}",
      output: "Nhap hai so a va b: 12 18\nBoi chung nho nhat la: 36",
      explanation: "Trong chương trình này, chúng ta kết hợp cả thuật toán GCD và LCM. Hướng dẫn khai báo: return (a / gcd(a, b)) * b; Phép chia trước này cực kỳ quan trọng vì nếu a và b là những số lớn, tích a * b có thể vượt quá giới hạn của kiểu dữ liệu long long, nhưng kết quả cuối cùng (LCM) thì vẫn nằm trong giới hạn. Việc sử dụng kiểu long long đảm bảo tính toán chính xác cho các giá trị lớn.",
      simpleExplanation: "Tìm LCM giống như việc bạn tìm xem khi nào hai chiếc đồng hồ báo thức cùng reo một lúc. Nếu một chiếc reo mỗi 2 phút, một chiếc reo mỗi 3 phút, thì chúng sẽ cùng reo vào phút thứ 6.",
      whenToUse: "Dùng trong các bài toán về lịch trình, tìm chu kỳ chung, quy đồng mẫu số phân số, hoặc trong các thuật toán liên quan đến lý thuyết số.",
      commonMistakes: "1. Quên xử lý trường hợp số bằng 0 (LCM sẽ bằng 0).\n2. Nhân a * b trước khi chia GCD dẫn đến tràn số (overflow).\n3. Nhầm lẫn giữa GCD và LCM.",
      quickTips: "Tích của hai số luôn bằng tích của GCD và LCM của chúng: a * b = GCD(a, b) * LCM(a, b). Đây là một tính chất toán học rất hữu ích!",
      steps: [
        { line: 5, explanation: "Hàm tính GCD bằng thuật toán Euclid tối ưu." },
        { line: 15, explanation: "Tính LCM bằng cách chia cho GCD trước để tránh tràn số." }
      ]
    },
    quizzes: generateQuizzes("algo_13", "Bội chung nhỏ nhất (LCM)"),
    practices: generatePractices("algo_13", "Bội chung nhỏ nhất (LCM)")
  },
  {
    id: "algo_14",
    title: "Thập phân sang Nhị phân (Decimal to Binary)",
    category: "ALGORITHM",
    content: {
      story: "Máy tính là những sinh vật đơn giản, chúng chỉ hiểu hai trạng thái: Bật (1) và Tắt (0). Khi bạn nhập số 10, máy tính sẽ 'dịch' nó sang ngôn ngữ của nó. Hãy tưởng tượng bạn đang chia một đống kẹo cho 2 người. Mỗi lần chia, nếu dư 1 viên thì bạn ghi lại '1', nếu không dư thì ghi '0'. Bạn cứ chia như vậy cho đến khi không còn kẹo. Những con số dư bạn ghi lại (theo thứ tự ngược lại) chính là mật mã nhị phân của số kẹo ban đầu!",
      concept: "Để chuyển một số thập phân sang nhị phân, ta chia số đó cho 2 và lấy phần dư. Tiếp tục chia thương số cho 2 cho đến khi thương bằng 0. Các phần dư thu được, khi viết theo thứ tự ngược lại, sẽ tạo thành số nhị phân.",
      example: "Chuyển số 13 sang nhị phân.\n13 / 2 = 6 dư 1\n6 / 2 = 3 dư 0\n3 / 2 = 1 dư 1\n1 / 2 = 0 dư 1\nKết quả (ngược lại): 1101.",
      idea: "Sử dụng một vòng lặp while để chia số n cho 2 liên tục. Lưu các phần dư (n % 2) vào một mảng hoặc vector. Sau khi n bằng 0, đảo ngược mảng đó để có kết quả đúng.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cout << \"Nhap mot so thap phan: \";\n    cin >> n;\n\n    if (n == 0) {\n        cout << \"Ket qua nhi phan: 0\" << endl;\n    } else {\n        vector<int> binary;\n        int temp = n;\n        while (temp > 0) {\n            binary.push_back(temp % 2);\n            temp /= 2;\n        }\n        reverse(binary.begin(), binary.end());\n        \n        cout << \"Ket qua nhi phan cua \" << n << \" la: \";\n        for (int bit : binary) cout << bit;\n        cout << endl;\n    }\n    return 0;\n}",
      output: "Nhap mot so thap phan: 13\nKet qua nhi phan cua 13 la: 1101",
      explanation: "Trong chương trình này, chúng ta sử dụng một vector để lưu trữ các bit dư. Hướng dẫn khai báo: binary.push_back(temp % 2); Vì các bit được tìm thấy từ hàng đơn vị trở lên, nên chúng ta cần dùng hàm reverse() từ thư viện <algorithm> để đảo ngược chúng lại cho đúng thứ tự đọc từ trái sang phải. Trường hợp đặc biệt n = 0 cần được xử lý riêng vì vòng lặp while sẽ không chạy.",
      simpleExplanation: "Chuyển sang nhị phân giống như việc bạn đổi tiền lẻ. Bạn cứ đổi sang tờ mệnh giá 2 đồng, phần dư còn lại chính là các bit 0 hoặc 1.",
      whenToUse: "Dùng khi làm việc với các hệ thống nhị phân, lập trình nhúng, xử lý bit (bitmask), hoặc khi cần hiểu cách máy tính lưu trữ dữ liệu.",
      commonMistakes: "1. Quên đảo ngược thứ tự các phần dư (dẫn đến kết quả bị ngược).\n2. Không xử lý trường hợp số 0.\n3. Nhầm lẫn giữa phép chia lấy nguyên (/) và phép chia lấy dư (%).",
      quickTips: "Trong C++, bạn có thể dùng thư viện <bitset> để chuyển đổi và in ra số nhị phân một cách cực kỳ nhanh chóng mà không cần tự viết thuật toán!",
      steps: [
        { line: 17, explanation: "Lấy phần dư khi chia cho 2 để tìm bit hiện tại." },
        { line: 18, explanation: "Chia nguyên cho 2 để tiếp tục xét bit tiếp theo." },
        { line: 20, explanation: "Đảo ngược vector để các bit nằm đúng thứ tự từ cao đến thấp." }
      ]
    },
    quizzes: generateQuizzes("algo_14", "Thập phân sang Nhị phân"),
    practices: generatePractices("algo_14", "Thập phân sang Nhị phân")
  },
  {
    id: "algo_15",
    title: "Sàng Eratosthenes (Sieve of Eratosthenes)",
    category: "ALGORITHM",
    content: {
      story: "Bạn có một bảng số từ 2 đến 100 và muốn tìm tất cả các số nguyên tố. Thay vì kiểm tra từng số một cách vất vả, bạn dùng một chiếc 'sàng'. Đầu tiên, bạn giữ lại số 2 và gạch bỏ tất cả các bội số của nó (4, 6, 8...). Tiếp theo, bạn giữ lại số 3 và gạch bỏ các bội của nó (9, 15...). Bạn cứ làm như vậy với các số chưa bị gạch. Cuối cùng, những con số còn trụ lại trên bảng chính là những số nguyên tố quý giá. Đây là cách nhanh nhất để tìm hàng loạt số nguyên tố!",
      concept: "Sàng Eratosthenes là thuật toán tối ưu để tìm tất cả các số nguyên tố nhỏ hơn hoặc bằng N. Độ phức tạp là O(N log log N), nhanh hơn rất nhiều so với việc kiểm tra từng số đơn lẻ.",
      example: "Tìm các số nguyên tố <= 10.\nBắt đầu: [2, 3, 4, 5, 6, 7, 8, 9, 10]\nGạch bội của 2: [2, 3, 5, 7, 9]\nGạch bội của 3: [2, 3, 5, 7]\nKết quả: 2, 3, 5, 7.",
      idea: "Sử dụng một mảng boolean đánh dấu tất cả là true. Duyệt từ p = 2. Nếu p là số nguyên tố, ta duyệt qua tất cả các bội của p (p*2, p*3...) và đánh dấu chúng là false. Sau khi kết thúc, các vị trí vẫn là true chính là số nguyên tố.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid sieve(int n) {\n    vector<bool> is_prime(n + 1, true);\n    is_prime[0] = is_prime[1] = false;\n    for (int p = 2; p * p <= n; p++) {\n        if (is_prime[p]) {\n            for (int i = p * p; i <= n; i += p)\n                is_prime[i] = false;\n        }\n    }\n    cout << \"Cac so nguyen to nho hon hoac bang \" << n << \" la: \";\n    for (int p = 2; p <= n; p++) {\n        if (is_prime[p]) cout << p << \" \";\n    }\n    cout << endl;\n}\n\nint main() {\n    int n;\n    cout << \"Nhap gioi han N: \";\n    cin >> n;\n    sieve(n);\n    return 0;\n}",
      output: "Nhap gioi han N: 20\nCac so nguyen to nho hon hoac bang 20 la: 2 3 5 7 11 13 17 19",
      explanation: "Trong thuật toán này, chúng ta sử dụng một vector<bool> để tiết kiệm bộ nhớ. Hướng dẫn khai báo: for (int i = p * p; i <= n; i += p); Việc bắt đầu gạch từ p * p là một sự tối ưu, vì các bội nhỏ hơn (như p * 2, p * 3) đã bị các số nguyên tố nhỏ hơn gạch trước đó rồi. Thuật toán này cực kỳ hiệu quả khi bạn cần liệt kê số nguyên tố trong một khoảng lớn.",
      simpleExplanation: "Sàng Eratosthenes giống như việc bạn dùng một chiếc lưới lọc. Bạn lọc bỏ các số chia hết cho 2, sau đó lọc bỏ các số chia hết cho 3... những gì còn lại là những 'hạt cát' nguyên tố tinh khiết.",
      whenToUse: "Dùng khi cần tìm tất cả các số nguyên tố trong một phạm vi lớn (ví dụ từ 1 đến 1 triệu), hoặc khi cần tiền xử lý dữ liệu cho các bài toán số học.",
      commonMistakes: "1. Quên đánh dấu 0 và 1 không phải là số nguyên tố.\n2. Khai báo mảng quá nhỏ (cần n + 1 phần tử).\n3. Nhầm lẫn giữa chỉ số mảng và giá trị số cần kiểm tra.",
      quickTips: "Với N lên đến 10 triệu, Sàng Eratosthenes vẫn có thể chạy trong chưa đầy 1 giây trên các máy tính hiện đại!",
      steps: [
        { line: 6, explanation: "Khởi tạo mảng đánh dấu, mặc định tất cả là số nguyên tố." },
        { line: 8, explanation: "Chỉ cần duyệt đến căn bậc hai của n để tối ưu hóa." },
        { line: 10, explanation: "Gạch bỏ tất cả các bội số của số nguyên tố hiện tại." }
      ]
    },
    quizzes: generateQuizzes("algo_15", "Sàng Eratosthenes"),
    practices: generatePractices("algo_15", "Sàng Eratosthenes")
  },
  {
    id: "algo_16",
    title: "Lũy thừa nhị phân (Binary Exponentiation)",
    category: "ALGORITHM",
    content: {
      story: "Bạn cần tính 2 mũ 1000. Nếu nhân 2 liên tiếp 1000 lần, bạn sẽ kiệt sức và máy tính cũng tốn rất nhiều công sức. Nhưng hãy để ý: 2^10 = (2^5)^2. Thay vì tính 2^10, bạn chỉ cần tính 2^5 rồi bình phương nó lên. Bằng cách chia đôi số mũ liên tục, bạn có thể tính được những lũy thừa khổng lồ chỉ trong chớp mắt. Đây chính là phép thuật 'chia để trị' trong toán học máy tính.",
      concept: "Lũy thừa nhị phân (Binary Exponentiation) giúp tính a^b trong O(log b) bước thay vì O(b). Ý tưởng là: nếu b chẵn, a^b = (a^(b/2))^2; nếu b lẻ, a^b = a * a^(b-1).",
      example: "Tính 3^4.\n3^4 = (3^2)^2 = 9^2 = 81.\nChỉ mất 2 bước tính toán thay vì 4 bước.",
      idea: "Sử dụng vòng lặp while. Trong mỗi bước, nếu số mũ b lẻ, ta nhân kết quả với cơ số a. Sau đó bình phương cơ số a và chia đôi số mũ b. Quá trình này lặp lại cho đến khi số mũ bằng 0.",
      code: "#include <iostream>\nusing namespace std;\n\nlong long power(long long a, long long b, long long m) {\n    long long res = 1;\n    a %= m;\n    while (b > 0) {\n        if (b % 2 == 1) res = (res * a) % m;\n        a = (a * a) % m;\n        b /= 2;\n    }\n    return res;\n}\n\nint main() {\n    long long a, b, m;\n    cout << \"Tinh (a^b) % m\\n\";\n    cout << \"Nhap a, b, m: \";\n    cin >> a >> b >> m;\n    cout << \"Ket qua: \" << power(a, b, m) << endl;\n    return 0;\n}",
      output: "Nhap a, b, m: 2 10 1000\nKet qua: 24",
      explanation: "Trong chương trình này, chúng ta tính lũy thừa kết hợp với phép chia lấy dư (modulo) để tránh tràn số. Hướng dẫn khai báo: res = (res * a) % m; Thuật toán này cực kỳ mạnh mẽ vì ngay cả với số mũ lên đến hàng tỷ, máy tính cũng chỉ mất khoảng 30-40 bước tính toán. Việc chia đôi số mũ giúp giảm độ phức tạp từ tuyến tính xuống logarit.",
      simpleExplanation: "Lũy thừa nhị phân giống như việc bạn gấp một tờ giấy. Mỗi lần gấp, độ dày tăng gấp đôi. Chỉ sau vài lần gấp, độ dày sẽ tăng lên rất lớn mà không cần phải xếp từng tờ giấy một.",
      whenToUse: "Dùng trong các thuật toán mật mã (như RSA), tính toán số học lớn, hoặc khi cần tính các giá trị lũy thừa trong các bài toán thi lập trình.",
      commonMistakes: "1. Quên thực hiện phép chia dư ở mỗi bước (dẫn đến tràn số).\n2. Không xử lý trường hợp cơ số a lớn hơn m ngay từ đầu.\n3. Nhầm lẫn giữa phép nhân dồn và phép bình phương cơ số.",
      quickTips: "Thuật toán này còn được gọi là 'Bình phương và Nhân' (Square and Multiply), một kỹ thuật nền tảng trong an ninh mạng!",
      steps: [
        { line: 7, explanation: "Nếu số mũ hiện tại là lẻ, nhân cơ số vào kết quả." },
        { line: 8, explanation: "Bình phương cơ số để chuẩn bị cho bước tiếp theo." },
        { line: 9, explanation: "Chia đôi số mũ để giảm độ phức tạp." }
      ]
    },
    quizzes: generateQuizzes("algo_16", "Lũy thừa nhị phân"),
    practices: generatePractices("algo_16", "Lũy thừa nhị phân")
  },
  {
    id: "algo_17",
    title: "Nghịch đảo modulo (Modular Inverse)",
    category: "ALGORITHM",
    content: {
      story: "Trong thế giới của phép chia dư (modulo), phép chia thông thường không tồn tại. Nếu bạn muốn 'chia' cho 2, bạn thực chất phải tìm một con số đặc biệt mà khi nhân với 2, kết quả chia dư cho M sẽ bằng 1. Con số đó gọi là nghịch đảo modulo. Nó giống như một chiếc chìa khóa vạn năng giúp bạn thực hiện các phép tính phức tạp trong mật mã học và bảo mật thông tin.",
      concept: "Nghịch đảo modulo của a modulo m là số x sao cho (a * x) % m = 1. Nó tồn tại khi và chỉ khi a và m nguyên tố cùng nhau (GCD(a, m) = 1). Nếu m là số nguyên tố, ta có thể dùng Định lý Fermat nhỏ: x = a^(m-2) % m.",
      example: "Tìm nghịch đảo của 3 mod 7.\n3 * 5 = 15. 15 % 7 = 1.\nVậy nghịch đảo là 5.",
      idea: "Sử dụng thuật toán Lũy thừa nhị phân để tính a^(m-2) % m. Đây là cách nhanh nhất khi m là số nguyên tố. Nếu m không phải số nguyên tố, ta cần dùng thuật toán Euclid mở rộng.",
      code: "#include <iostream>\nusing namespace std;\n\nlong long power(long long a, long long b, long long m) {\n    long long res = 1;\n    a %= m;\n    while (b > 0) {\n        if (b % 2 == 1) res = (res * a) % m;\n        a = (a * a) % m;\n        b /= 2;\n    }\n    return res;\n}\n\n// Nghich dao modulo khi m la so nguyen to\nlong long modInverse(long long n, long long m) {\n    return power(n, m - 2, m);\n}\n\nint main() {\n    long long a, m;\n    cout << \"Tim nghich dao modulo cua a mod m (m la so nguyen to)\\n\";\n    cout << \"Nhap a va m: \";\n    cin >> a >> m;\n    cout << \"Nghich dao modulo la: \" << modInverse(a, m) << endl;\n    return 0;\n}",
      output: "Nhap a va m: 3 7\nNghich dao modulo la: 5",
      explanation: "Trong chương trình này, chúng ta áp dụng Định lý Fermat nhỏ. Hướng dẫn khai báo: return power(n, m - 2, m); Định lý này phát biểu rằng nếu m là số nguyên tố, thì a^(m-1) chia dư cho m luôn bằng 1. Do đó, a * a^(m-2) chia dư cho m cũng bằng 1. Đây là nền tảng cho việc thực hiện phép chia trong các bài toán modulo phức tạp.",
      simpleExplanation: "Nghịch đảo modulo giống như việc bạn tìm một 'đối trọng'. Trong phép nhân thông thường, nghịch đảo của 2 là 1/2. Trong phép chia dư, nghịch đảo là một số nguyên khác sao cho tích của chúng 'vừa vặn' tạo ra số dư 1.",
      whenToUse: "Dùng khi cần tính tổ hợp (nCr) modulo M, giải các hệ phương trình đồng dư, hoặc trong các thuật toán mã hóa công khai.",
      commonMistakes: "1. Áp dụng Định lý Fermat khi m không phải là số nguyên tố (dẫn đến kết quả sai).\n2. Quên kiểm tra điều kiện GCD(a, m) = 1 (nếu không bằng 1 thì không có nghịch đảo).\n3. Sai số mũ (phải là m - 2, không phải m - 1).",
      quickTips: "Nếu m không phải số nguyên tố, bạn hãy tìm hiểu về 'Thuật toán Euclid mở rộng' để tìm nghịch đảo modulo nhé!",
      steps: [
        { line: 16, explanation: "Sử dụng hàm lũy thừa nhị phân đã học để tính toán hiệu quả." },
        { line: 17, explanation: "Áp dụng công thức Fermat nhỏ để tìm nghịch đảo." }
      ]
    },
    quizzes: generateQuizzes("algo_17", "Nghịch đảo modulo"),
    practices: generatePractices("algo_17", "Nghịch đảo modulo")
  },
  {
    id: "algo_18",
    title: "Tổng ma trận (Matrix Addition)",
    category: "ALGORITHM",
    content: {
      story: "Bạn có hai bảng điểm của hai lớp học khác nhau. Mỗi bảng có cùng số hàng (học sinh) và số cột (môn học). Bạn muốn tính tổng điểm của từng học sinh cho từng môn học tương ứng. Phép toán này giống như việc bạn đặt hai bảng điểm chồng lên nhau và cộng các ô ở cùng một vị trí lại với nhau. Đó chính là phép cộng ma trận!",
      concept: "Để cộng hai ma trận, chúng phải có cùng kích thước (cùng số hàng và số cột). Ma trận kết quả sẽ có cùng kích thước, với mỗi phần tử là tổng của hai phần tử tương ứng từ hai ma trận ban đầu.",
      example: "Ma trận A: [[1, 2], [3, 4]]\nMa trận B: [[5, 6], [7, 8]]\nKết quả C: [[6, 8], [10, 12]]",
      idea: "Sử dụng các vòng lặp lồng nhau để duyệt qua từng hàng và từng cột. Với mỗi vị trí (i, j), ta tính C[i][j] = A[i][j] + B[i][j].",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int rows, cols;\n    cout << \"Nhap so hang va so cot: \";\n    cin >> rows >> cols;\n\n    vector<vector<int>> A(rows, vector<int>(cols));\n    vector<vector<int>> B(rows, vector<int>(cols));\n    vector<vector<int>> C(rows, vector<int>(cols));\n\n    cout << \"Nhap ma tran A:\\n\";\n    for (int i = 0; i < rows; i++)\n        for (int j = 0; j < cols; j++) cin >> A[i][j];\n\n    cout << \"Nhap ma tran B:\\n\";\n    for (int i = 0; i < rows; i++)\n        for (int j = 0; j < cols; j++) cin >> B[i][j];\n\n    for (int i = 0; i < rows; i++)\n        for (int j = 0; j < cols; j++)\n            C[i][j] = A[i][j] + B[i][j];\n\n    cout << \"Ma tran tong C:\\n\";\n    for (int i = 0; i < rows; i++) {\n        for (int j = 0; j < cols; j++) cout << C[i][j] << \" \";\n        cout << endl;\n    }\n    return 0;\n}",
      output: "Nhap so hang va so cot: 2 2\nNhap ma tran A: 1 2 3 4\nNhap ma tran B: 5 6 7 8\nMa tran tong C: 6 8 10 12",
      explanation: "Trong chương trình này, chúng ta sử dụng vector lồng nhau để đại diện cho ma trận. Hướng dẫn khai báo: vector<vector<int>> A(rows, vector<int>(cols)); Chúng ta sử dụng hai vòng lặp for lồng nhau để nhập dữ liệu và một cặp vòng lặp khác để thực hiện phép cộng. Đây là cách tiếp cận cơ bản và hiệu quả nhất cho các ma trận có kích thước vừa phải.",
      simpleExplanation: "Cộng ma trận giống như việc bạn cộng hai danh sách mua hàng tương ứng: lấy số lượng táo của túi A cộng với số lượng táo của túi B.",
      whenToUse: "Dùng trong xử lý ảnh (cộng các kênh màu), tính toán thống kê, hoặc trong các mô phỏng vật lý đơn giản.",
      commonMistakes: "1. Cộng hai ma trận không cùng kích thước.\n2. Nhầm lẫn giữa chỉ số hàng (i) và chỉ số cột (j).\n3. Quên khởi tạo kích thước cho ma trận kết quả.",
      quickTips: "Phép cộng ma trận có tính chất giao hoán: A + B = B + A. Kết quả luôn không đổi dù bạn cộng theo thứ tự nào!",
      steps: [
        { line: 11, explanation: "Khai báo ma trận 2 chiều bằng vector lồng nhau." },
        { line: 22, explanation: "Thực hiện phép cộng tại từng vị trí tương ứng." }
      ]
    },
    quizzes: generateQuizzes("algo_18", "Tổng ma trận"),
    practices: generatePractices("algo_18", "Tổng ma trận")
  },
  {
    id: "algo_19",
    title: "Ma trận chuyển vị (Matrix Transpose)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang xem một bức ảnh phong cảnh nằm ngang, nhưng bạn muốn xoay nó lại để xem theo chiều dọc. Trong toán học, việc biến các hàng thành các cột và các cột thành các hàng được gọi là tìm ma trận chuyển vị. Nó giống như việc bạn lật ngược thế giới của các con số qua một đường chéo chính!",
      concept: "Ma trận chuyển vị của ma trận A kích thước M x N là ma trận B kích thước N x M sao cho B[j][i] = A[i][j] với mọi i, j. Nói cách khác, hàng thứ i của A trở thành cột thứ i của B.",
      example: "Ma trận A (2x3): [[1, 2, 3], [4, 5, 6]]\nChuyển vị T (3x2): [[1, 4], [2, 5], [3, 6]]",
      idea: "Duyệt qua từng phần tử A[i][j] của ma trận gốc và gán nó vào vị trí T[j][i] của ma trận mới. Lưu ý rằng nếu ma trận gốc có kích thước R x C thì ma trận chuyển vị sẽ có kích thước C x R.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int rows, cols;\n    cout << \"Nhap so hang va so cot: \";\n    cin >> rows >> cols;\n\n    vector<vector<int>> A(rows, vector<int>(cols));\n    cout << \"Nhap ma tran A:\\n\";\n    for (int i = 0; i < rows; i++)\n        for (int j = 0; j < cols; j++) cin >> A[i][j];\n\n    vector<vector<int>> T(cols, vector<int>(rows));\n    for (int i = 0; i < rows; i++)\n        for (int j = 0; j < cols; j++)\n            T[j][i] = A[i][j];\n\n    cout << \"Ma tran chuyen vi:\\n\";\n    for (int i = 0; i < cols; i++) {\n        for (int j = 0; j < rows; j++) cout << T[i][j] << \" \";\n        cout << endl;\n    }\n    return 0;\n}",
      output: "Nhap so hang va so cot: 2 3\nNhap ma tran A: 1 2 3 4 5 6\nMa tran chuyen vi: 1 4 2 5 3 6",
      explanation: "Trong chương trình này, chúng ta hoán đổi vai trò của chỉ số hàng và cột. Hướng dẫn khai báo: T[j][i] = A[i][j]; Ma trận chuyển vị T được khởi tạo với số hàng bằng số cột của A và số cột bằng số hàng của A. Đây là một thao tác cơ bản nhưng cực kỳ quan trọng trong đại số tuyến tính và xử lý dữ liệu.",
      simpleExplanation: "Ma trận chuyển vị giống như việc bạn xoay một tờ giấy kẻ ô 90 độ và lật nó lại, sao cho những gì đang nằm ngang giờ sẽ nằm dọc.",
      whenToUse: "Dùng trong các thuật toán đồ họa, giải hệ phương trình tuyến tính, hoặc khi cần thay đổi cách biểu diễn dữ liệu để tính toán dễ dàng hơn.",
      commonMistakes: "1. Quên đảo ngược kích thước hàng và cột cho ma trận mới.\n2. Nhầm lẫn giữa A[i][j] và A[j][i] khi gán giá trị.\n3. Truy cập ngoài phạm vi mảng nếu không cẩn thận với kích thước mới.",
      quickTips: "Nếu ma trận là ma trận vuông (số hàng = số cột), bạn có thể thực hiện chuyển vị ngay trên chính ma trận đó bằng cách hoán đổi A[i][j] và A[j][i] với j > i!",
      steps: [
        { line: 15, explanation: "Khởi tạo ma trận chuyển vị với kích thước đảo ngược (cols x rows)." },
        { line: 18, explanation: "Gán phần tử hàng i cột j của A vào hàng j cột i của T." }
      ]
    },
    quizzes: generateQuizzes("algo_19", "Ma trận chuyển vị"),
    practices: generatePractices("algo_19", "Ma trận chuyển vị")
  },
  {
    id: "algo_20",
    title: "Nhân ma trận (Matrix Multiplication)",
    category: "ALGORITHM",
    content: {
      story: "Nhân ma trận không đơn giản như phép cộng. Nó giống như một quy trình lắp ráp phức tạp: mỗi hàng của ma trận thứ nhất sẽ kết hợp với mỗi cột của ma trận thứ hai để tạo ra một giá trị mới. Đây là nền tảng của đồ họa máy tính, trí tuệ nhân tạo và xử lý hình ảnh. Mọi chuyển động của nhân vật trong game 3D đều được tính toán thông qua những phép nhân ma trận khổng lồ này!",
      concept: "Để nhân ma trận A (m x n) với ma trận B (n x p), số cột của A phải bằng số hàng của B. Ma trận kết quả C sẽ có kích thước (m x p), với C[i][j] là tổng của các tích A[i][k] * B[k][j] với k chạy từ 0 đến n-1.",
      example: "A (1x2): [[1, 2]], B (2x1): [[3], [4]]\nC (1x1): [[1*3 + 2*4]] = [[11]]",
      idea: "Sử dụng 3 vòng lặp lồng nhau. Vòng lặp i duyệt qua hàng của A, vòng lặp j duyệt qua cột của B, và vòng lặp k thực hiện phép nhân và cộng dồn các phần tử tương ứng.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int m, n, p;\n    cout << \"Nhap m, n, p (A: m x n, B: n x p): \";\n    cin >> m >> n >> p;\n\n    vector<vector<int>> A(m, vector<int>(n));\n    vector<vector<int>> B(n, vector<int>(p));\n    vector<vector<int>> C(m, vector<int>(p, 0));\n\n    cout << \"Nhap ma tran A:\\n\";\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++) cin >> A[i][j];\n\n    cout << \"Nhap ma tran B:\\n\";\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < p; j++) cin >> B[i][j];\n\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < p; j++)\n            for (int k = 0; k < n; k++)\n                C[i][j] += A[i][k] * B[k][j];\n\n    cout << \"Ma tran ket qua C:\\n\";\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < p; j++) cout << C[i][j] << \" \";\n        cout << endl;\n    }\n    return 0;\n}",
      output: "Nhap m, n, p: 2 2 2\nNhap A: 1 2 3 4\nNhap B: 5 6 7 8\nMa tran ket qua C: 19 22 43 50",
      explanation: "Trong chương trình này, chúng ta sử dụng 3 vòng lặp lồng nhau. Hướng dẫn khai báo: C[i][j] += A[i][k] * B[k][j]; Đây là phần cốt lõi của thuật toán. Độ phức tạp là O(m*n*p), hay O(N^3) nếu là ma trận vuông. Lưu ý quan trọng là số cột của ma trận đầu phải khớp với số hàng của ma trận sau, nếu không phép nhân sẽ không thể thực hiện được.",
      simpleExplanation: "Nhân ma trận giống như việc bạn tính tổng tiền hóa đơn: lấy số lượng từng món hàng (hàng của A) nhân với đơn giá tương ứng (cột của B) rồi cộng tất cả lại.",
      whenToUse: "Dùng trong đồ họa 3D (xoay, dịch chuyển vật thể), mạng nơ-ron nhân tạo (AI), giải hệ phương trình, và các mô phỏng khoa học phức tạp.",
      commonMistakes: "1. Nhân hai ma trận không khớp kích thước (số cột A != số hàng B).\n2. Quên khởi tạo ma trận kết quả bằng 0 trước khi cộng dồn.\n3. Sai thứ tự các vòng lặp dẫn đến kết quả sai hoặc lỗi truy cập bộ nhớ.",
      quickTips: "Thứ tự nhân ma trận cực kỳ quan trọng: A * B thường khác hoàn toàn với B * A. Đây gọi là tính chất không giao hoán!",
      steps: [
        { line: 12, explanation: "Khởi tạo ma trận kết quả C với toàn số 0 để chuẩn bị cộng dồn." },
        { line: 23, explanation: "Vòng lặp thứ 3 (k) dùng để tính tổng tích của hàng i và cột j." }
      ]
    },
    quizzes: generateQuizzes("algo_20", "Nhân ma trận"),
    practices: generatePractices("algo_20", "Nhân ma trận")
  },
  {
    id: "algo_21",
    title: "Sắp xếp nổi bọt (Bubble Sort)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng một hàng các bong bóng xà phòng có kích thước khác nhau dưới nước. Những bong bóng to hơn, nặng hơn sẽ từ từ 'nổi' lên phía trên. Trong thuật toán này, các số lớn hơn cũng sẽ dần dần được đẩy về phía cuối hàng thông qua việc so sánh và đổi chỗ liên tục với người hàng xóm của mình. Sau mỗi vòng, số lớn nhất sẽ 'nổi' về đúng vị trí của nó!",
      concept: "Bubble Sort hoạt động bằng cách lặp đi lặp lại việc duyệt qua danh sách, so sánh các cặp phần tử kề nhau và tráo đổi chúng nếu chúng đứng sai thứ tự. Quá trình này lặp lại cho đến khi không còn cặp nào cần tráo đổi.",
      example: "Mảng: [5, 1, 4, 2]\nBước 1: [1, 5, 4, 2] -> [1, 4, 5, 2] -> [1, 4, 2, 5]\nSố 5 đã nổi về cuối. Tiếp tục với phần còn lại.",
      idea: "Sử dụng hai vòng lặp lồng nhau. Vòng lặp ngoài đảm bảo thực hiện đủ số lần duyệt. Vòng lặp trong thực hiện so sánh và đổi chỗ các phần tử kề nhau. Có thể tối ưu bằng cách dùng một biến cờ hiệu (swapped) để dừng sớm nếu mảng đã được sắp xếp.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid bubbleSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = 0; i < n - 1; i++) {\n        bool swapped = false;\n        for (int j = 0; j < n - i - 1; j++) {\n            if (arr[j] > arr[j + 1]) {\n                swap(arr[j], arr[j + 1]);\n                swapped = true;\n            }\n        }\n        if (!swapped) break; // Mang da sap xep xong\n    }\n}\n\nint main() {\n    int n;\n    cout << \"Nhap so phan tu: \";\n    cin >> n;\n    vector<int> arr(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    bubbleSort(arr);\n\n    cout << \"Mang sau khi sap xep: \";\n    for (int x : arr) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
      output: "Nhap so phan tu: 5\nNhap cac phan tu: 5 1 4 2 8\nMang sau khi sap xep: 1 2 4 5 8",
      explanation: "Trong thuật toán này, chúng ta sử dụng hàm swap() để đổi chỗ. Hướng dẫn khai báo: if (arr[j] > arr[j + 1]) swap(arr[j], arr[j + 1]); Biến swapped giúp thuật toán chạy nhanh hơn trong trường hợp mảng đã gần như được sắp xếp. Độ phức tạp trung bình là O(N^2), nhưng với mảng đã sắp xếp, nó chỉ tốn O(N).",
      simpleExplanation: "Sắp xếp nổi bọt giống như việc bạn xếp hàng học sinh theo chiều cao: bạn cứ so sánh hai bạn đứng cạnh nhau, nếu bạn cao hơn đứng trước thì đổi chỗ cho nhau.",
      whenToUse: "Dùng cho mục đích giáo dục để hiểu về thuật toán sắp xếp, hoặc khi làm việc với các mảng có kích thước rất nhỏ.",
      commonMistakes: "1. Quên giới hạn vòng lặp trong (n - i - 1) dẫn đến so sánh thừa hoặc lỗi chỉ số.\n2. Không sử dụng biến tối ưu swapped khiến thuật toán luôn chạy O(N^2).\n3. Nhầm lẫn giữa sắp xếp tăng dần và giảm dần.",
      quickTips: "Dù đơn giản, Bubble Sort là nền tảng để hiểu các thuật toán sắp xếp phức tạp hơn như Quick Sort hay Merge Sort!",
      steps: [
        { line: 9, explanation: "Biến cờ hiệu dùng để kiểm tra xem có sự thay đổi nào trong vòng lặp này không." },
        { line: 10, explanation: "Vòng lặp trong chỉ cần duyệt đến các phần tử chưa được cố định ở cuối." }
      ]
    },
    quizzes: generateQuizzes("algo_21", "Sắp xếp nổi bọt (Bubble Sort)"),
    practices: generatePractices("algo_21", "Sắp xếp nổi bọt (Bubble Sort)")
  },
  {
    id: "algo_22",
    title: "Sắp xếp chọn (Selection Sort)",
    category: "ALGORITHM",
    content: {
      story: "Bạn đang đứng trước một đống sách lộn xộn và muốn xếp chúng theo thứ tự từ thấp đến cao. Bạn nhìn lướt qua cả đống sách, tìm cuốn mỏng nhất và đặt nó vào vị trí đầu tiên. Sau đó, bạn nhìn vào phần còn lại, lại tìm cuốn mỏng nhất trong đó và đặt vào vị trí thứ hai. Bạn cứ làm như vậy cho đến khi cuốn sách cuối cùng được đặt đúng chỗ. Đó chính là cách Sắp xếp chọn vận hành!",
      concept: "Selection Sort chia mảng thành hai phần: phần đã sắp xếp và phần chưa sắp xếp. Trong mỗi bước, nó tìm phần tử nhỏ nhất trong phần chưa sắp xếp và hoán đổi nó với phần tử đầu tiên của phần đó.",
      example: "Mảng: [64, 25, 12, 22, 11]\nTìm min trong cả mảng: 11. Đổi chỗ với 64: [11, 25, 12, 22, 64]\nTìm min trong phần còn lại: 12. Đổi chỗ với 25: [11, 12, 25, 22, 64]...",
      idea: "Sử dụng hai vòng lặp. Vòng lặp ngoài (i) xác định vị trí hiện tại cần tìm phần tử nhỏ nhất. Vòng lặp trong (j) tìm giá trị nhỏ nhất từ vị trí i đến cuối mảng. Sau khi tìm được, thực hiện hoán đổi.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid selectionSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = 0; i < n - 1; i++) {\n        int min_idx = i;\n        for (int j = i + 1; j < n; j++) {\n            if (arr[j] < arr[min_idx])\n                min_idx = j;\n        }\n        swap(arr[i], arr[min_idx]);\n    }\n}\n\nint main() {\n    int n;\n    cout << \"Nhap so phan tu: \";\n    cin >> n;\n    vector<int> arr(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    selectionSort(arr);\n\n    cout << \"Mang sau khi sap xep: \";\n    for (int x : arr) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
      output: "Nhap so phan tu: 5\nNhap cac phan tu: 64 25 12 22 11\nMang sau khi sap xep: 11 12 22 25 64",
      explanation: "Trong thuật toán này, điểm mấu chốt là việc duy trì chỉ số của phần tử nhỏ nhất (min_idx). Hướng dẫn khai báo: if (arr[j] < arr[min_idx]) min_idx = j; Khác với Bubble Sort thực hiện nhiều lần đổi chỗ, Selection Sort chỉ thực hiện tối đa một lần đổi chỗ cho mỗi vòng lặp ngoài. Điều này làm cho nó hiệu quả hơn về mặt ghi dữ liệu (write operations) mặc dù độ phức tạp vẫn là O(N^2).",
      simpleExplanation: "Sắp xếp chọn giống như việc bạn đi chợ chọn hoa quả: bạn đi hết một lượt hàng, chọn quả ngon nhất để vào giỏ, sau đó lại đi tiếp để chọn quả ngon thứ hai.",
      whenToUse: "Dùng khi việc ghi dữ liệu vào bộ nhớ tốn kém hơn việc so sánh, hoặc khi cần một thuật toán sắp xếp đơn giản, dễ cài đặt.",
      commonMistakes: "1. Khởi tạo min_idx sai (phải là i cho mỗi vòng lặp mới).\n2. Nhầm lẫn giữa giá trị nhỏ nhất và chỉ số của giá trị nhỏ nhất.\n3. Quên thực hiện bước hoán đổi sau khi kết thúc vòng lặp trong.",
      quickTips: "Selection Sort luôn thực hiện O(N^2) phép so sánh, bất kể mảng ban đầu đã được sắp xếp hay chưa!",
      steps: [
        { line: 8, explanation: "Giả định phần tử đầu tiên của phần chưa sắp xếp là nhỏ nhất." },
        { line: 12, explanation: "Cập nhật chỉ số của phần tử nhỏ nhất nếu tìm thấy giá trị bé hơn." }
      ]
    },
    quizzes: generateQuizzes("algo_22", "Sắp xếp chọn (Selection Sort)"),
    practices: generatePractices("algo_22", "Sắp xếp chọn (Selection Sort)")
  },
  {
    id: "algo_23",
    title: "Sắp xếp chèn (Insertion Sort)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang chơi bài và muốn sắp xếp các quân bài trên tay mình. Bạn cầm quân bài thứ hai, so sánh nó với quân bài thứ nhất. Nếu nó nhỏ hơn, bạn chèn nó vào trước. Tiếp theo, bạn cầm quân bài thứ ba, so sánh nó với các quân bài đã được sắp xếp trước đó và tìm vị trí thích hợp để 'nhét' nó vào. Bạn cứ làm như vậy cho đến khi quân bài cuối cùng được đặt đúng chỗ. Đó chính là cách Sắp xếp chèn hoạt động!",
      concept: "Sắp xếp chèn (Insertion Sort) xây dựng mảng đã sắp xếp bằng cách lấy từng phần tử từ phần chưa sắp xếp và chèn nó vào vị trí đúng trong phần đã sắp xếp. Nó rất hiệu quả cho các mảng nhỏ hoặc mảng gần như đã được sắp xếp.",
      example: "Mảng: [12, 11, 13, 5, 6]\nBước 1: Xét 11. 11 < 12, chèn 11 trước 12: [11, 12, 13, 5, 6]\nBước 2: Xét 13. 13 > 12, giữ nguyên: [11, 12, 13, 5, 6]\nBước 3: Xét 5. 5 < 13, 12, 11, chèn 5 vào đầu: [5, 11, 12, 13, 6]\nBước 4: Xét 6. 6 < 13, 12, 11 nhưng > 5, chèn 6 sau 5: [5, 6, 11, 12, 13]",
      idea: "Duyệt từ phần tử thứ hai (i = 1) đến cuối mảng. Với mỗi phần tử, ta lưu nó vào biến 'key' và so sánh nó với các phần tử đứng trước. Nếu phần tử đứng trước lớn hơn 'key', ta dịch chuyển phần tử đó sang phải một vị trí. Quá trình dừng lại khi tìm được vị trí mà phần tử đứng trước nhỏ hơn hoặc bằng 'key'.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid insertionSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = 1; i < n; i++) {\n        int key = arr[i];\n        int j = i - 1;\n\n        // Di chuyen cac phan tu co gia tri lon hon key\n        // sang phai mot vi tri so voi vi tri hien tai cua chung\n        while (j >= 0 && arr[j] > key) {\n            arr[j + 1] = arr[j];\n            j = j - 1;\n        }\n        arr[j + 1] = key;\n    }\n}\n\nint main() {\n    int n;\n    cout << \"Nhap so phan tu: \";\n    cin >> n;\n    vector<int> arr(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    insertionSort(arr);\n\n    cout << \"Mang sau khi sap xep: \";\n    for (int x : arr) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
      output: "Nhap so phan tu: 5\nNhap cac phan tu: 12 11 13 5 6\nMang sau khi sap xep: 5 6 11 12 13",
      explanation: "Trong Insertion Sort, chúng ta coi phần tử đầu tiên là đã được sắp xếp. Hướng dẫn khai báo: int key = arr[i]; Biến 'key' lưu giá trị của phần tử đang được xem xét để chèn. Vòng lặp while thực hiện việc dịch chuyển các phần tử lớn hơn 'key' sang phải. Khi vòng lặp kết thúc, j + 1 chính là vị trí trống thích hợp để đặt 'key' vào. Thuật toán này có độ phức tạp O(N^2) trong trường hợp xấu nhất nhưng lại rất nhanh (O(N)) nếu mảng đã gần như sắp xếp.",
      simpleExplanation: "Sắp xếp chèn giống như cách bạn xếp hàng: bạn lấy một người mới đến, đi dọc hàng từ dưới lên, ai cao hơn thì lùi lại một bước, cho đến khi gặp người thấp hơn thì bạn đứng vào chỗ đó.",
      whenToUse: "Dùng cho các mảng có kích thước nhỏ, hoặc khi mảng đã gần như được sắp xếp sẵn. Nó cũng được dùng làm thuật toán bổ trợ cho các thuật toán phức tạp hơn như Quick Sort hay Merge Sort.",
      commonMistakes: "1. Quên lưu giá trị arr[i] vào biến key trước khi dịch chuyển các phần tử khác.\n2. Sai điều kiện trong vòng lặp while (thiếu j >= 0).\n3. Nhầm lẫn giữa việc đổi chỗ (swap) và dịch chuyển (shift).",
      quickTips: "Insertion Sort là một thuật toán sắp xếp ổn định (stable), nghĩa là nó giữ nguyên thứ tự tương đối của các phần tử có giá trị bằng nhau!",
      steps: [
        { line: 8, explanation: "Lưu phần tử hiện tại vào biến key để tìm vị trí chèn." },
        { line: 13, explanation: "Dịch chuyển các phần tử lớn hơn key sang phải để tạo khoảng trống." },
        { line: 17, explanation: "Chèn key vào vị trí trống đã tìm được." }
      ]
    },
    quizzes: generateQuizzes("algo_23", "Sắp xếp chèn (Insertion Sort)"),
    practices: generatePractices("algo_23", "Sắp xếp chèn (Insertion Sort)")
  },
  {
    id: "algo_24",
    title: "Sắp xếp trộn (Merge Sort)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn có một chồng bài khổng lồ cần sắp xếp. Thay vì cố gắng xếp cả chồng một lúc, bạn chia chồng bài đó thành hai nửa bằng nhau. Bạn nhờ hai người bạn, mỗi người sắp xếp một nửa. Khi họ đưa lại cho bạn hai chồng bài đã được sắp xếp, việc của bạn chỉ là 'trộn' chúng lại với nhau bằng cách so sánh các lá bài ở trên cùng của mỗi chồng. Đây chính là triết lý 'Chia để trị' của Merge Sort!",
      concept: "Merge Sort là thuật toán sắp xếp dựa trên kỹ thuật Chia để trị (Divide and Conquer). Nó chia mảng thành hai nửa, gọi đệ quy để sắp xếp từng nửa, sau đó trộn (merge) hai nửa đã sắp xếp lại thành một mảng hoàn chỉnh.",
      example: "Mảng: [38, 27, 43, 3, 9, 82, 10]\nChia: [38, 27, 43] và [3, 9, 82, 10]\nTiếp tục chia cho đến khi còn các mảng 1 phần tử.\nTrộn [38] và [27] -> [27, 38]\nTrộn [27, 38] và [43] -> [27, 38, 43]...\nKết quả cuối cùng: [3, 9, 10, 27, 38, 43, 82]",
      idea: "1. Chia mảng thành hai nửa tại vị trí giữa (mid).\n2. Gọi đệ quy Merge Sort cho nửa trái và nửa phải.\n3. Sử dụng hàm merge() để kết hợp hai mảng con đã sắp xếp thành một mảng lớn. Trong hàm merge, ta dùng các biến chỉ số để duyệt qua hai mảng con và chọn phần tử nhỏ hơn để đưa vào mảng kết quả.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// Ham tron hai mang con da sap xep\nvoid merge(vector<int>& arr, int l, int m, int r) {\n    int n1 = m - l + 1;\n    int n2 = r - m;\n    vector<int> L(n1), R(n2);\n\n    for (int i = 0; i < n1; i++) L[i] = arr[l + i];\n    for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];\n\n    int i = 0, j = 0, k = l;\n    while (i < n1 && j < n2) {\n        if (L[i] <= R[j]) {\n            arr[k] = L[i];\n            i++;\n        } else {\n            arr[k] = R[j];\n            j++;\n        }\n        k++;\n    }\n\n    while (i < n1) {\n        arr[k] = L[i];\n        i++; k++;\n    }\n    while (j < n2) {\n        arr[k] = R[j];\n        j++; k++;\n    }\n}\n\nvoid mergeSort(vector<int>& arr, int l, int r) {\n    if (l < r) {\n        int m = l + (r - l) / 2;\n        mergeSort(arr, l, m);\n        mergeSort(arr, m + 1, r);\n        merge(arr, l, m, r);\n    }\n}\n\nint main() {\n    int n;\n    cout << \"Nhap so phan tu: \";\n    cin >> n;\n    vector<int> arr(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    mergeSort(arr, 0, n - 1);\n\n    cout << \"Mang sau khi sap xep: \";\n    for (int x : arr) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
      output: "Nhap so phan tu: 7\nNhap cac phan tu: 38 27 43 3 9 82 10\nMang sau khi sap xep: 3 9 10 27 38 43 82",
      explanation: "Merge Sort là một trong những thuật toán sắp xếp hiệu quả nhất với độ phức tạp O(N log N) trong mọi trường hợp. Hướng dẫn khai báo: int m = l + (r - l) / 2; Việc tính 'mid' như thế này giúp tránh tràn số so với (l + r) / 2. Hàm merge() đóng vai trò cực kỳ quan trọng, nó sử dụng thêm bộ nhớ (các vector L và R) để tạm thời lưu trữ dữ liệu. Đây là lý do Merge Sort tốn bộ nhớ hơn so với các thuật toán sắp xếp tại chỗ (in-place) như Quick Sort.",
      simpleExplanation: "Sắp xếp trộn giống như việc hai đội quân nhỏ đã được huấn luyện kỹ càng hợp nhất lại thành một đội quân lớn. Bạn chỉ cần so sánh những người đứng đầu mỗi đội để xem ai sẽ đứng trước trong đội quân mới.",
      whenToUse: "Dùng khi cần một thuật toán sắp xếp ổn định, hoặc khi làm việc với các cấu trúc dữ liệu lớn không thể chứa hết trong RAM (External Sorting).",
      commonMistakes: "1. Sai chỉ số khi sao chép dữ liệu vào mảng con L và R.\n2. Quên điều kiện dừng của đệ quy (l < r).\n3. Không xử lý hết các phần tử còn dư trong mảng con sau vòng lặp while đầu tiên.",
      quickTips: "Merge Sort cực kỳ hiệu quả khi sắp xếp Danh sách liên kết (Linked List) vì nó không yêu cầu truy cập ngẫu nhiên vào các phần tử!",
      steps: [
        { line: 38, explanation: "Tính điểm giữa để chia mảng thành hai phần." },
        { line: 41, explanation: "Trộn hai nửa đã được sắp xếp lại với nhau." },
        { line: 15, explanation: "So sánh và chọn phần tử nhỏ hơn từ hai mảng con." }
      ]
    },
    quizzes: generateQuizzes("algo_24", "Sắp xếp trộn (Merge Sort)"),
    practices: generatePractices("algo_24", "Sắp xếp trộn (Merge Sort)")
  },
  {
    id: "algo_25",
    title: "Sắp xếp nhanh (Quick Sort)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang là một người quản lý thư viện. Bạn chọn một cuốn sách bất kỳ làm 'mốc' (pivot). Bạn yêu cầu nhân viên xếp tất cả những cuốn sách mỏng hơn cuốn mốc sang bên trái, và những cuốn dày hơn sang bên phải. Sau đó, bạn lại lặp lại quy trình này với hai nhóm sách mới cho đến khi mọi cuốn sách đều nằm đúng vị trí. Đây là cách Quick Sort 'thống trị' thế giới sắp xếp nhờ tốc độ cực nhanh của nó!",
      concept: "Quick Sort là thuật toán sắp xếp dựa trên kỹ thuật Chia để trị. Nó chọn một phần tử làm chốt (pivot) và phân chia mảng thành hai mảng con: một mảng chứa các phần tử nhỏ hơn chốt và một mảng chứa các phần tử lớn hơn chốt. Sau đó, nó gọi đệ quy để sắp xếp các mảng con.",
      example: "Mảng: [10, 7, 8, 9, 1, 5]\nChọn pivot là 5.\nPhân vùng: [1] 5 [10, 7, 8, 9]\nTiếp tục với [10, 7, 8, 9], chọn pivot là 9...\nKết quả: [1, 5, 7, 8, 9, 10]",
      idea: "1. Chọn một phần tử chốt (thường là phần tử cuối cùng).\n2. Sử dụng một biến chỉ số (i) để theo dõi vị trí của các phần tử nhỏ hơn chốt.\n3. Duyệt qua mảng, nếu gặp phần tử nhỏ hơn chốt, ta hoán đổi nó với phần tử tại vị trí i và tăng i.\n4. Cuối cùng, hoán đổi chốt vào vị trí i. Bây giờ, chốt đã đứng đúng vị trí cuối cùng của nó.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n// Ham phan vung (Partition)\nint partition(vector<int>& arr, int low, int high) {\n    int pivot = arr[high]; // Chon phan tu cuoi lam chot\n    int i = (low - 1);\n\n    for (int j = low; j <= high - 1; j++) {\n        // Neu phan tu hien tai nho hon chot\n        if (arr[j] < pivot) {\n            i++;\n            swap(arr[i], arr[j]);\n        }\n    }\n    swap(arr[i + 1], arr[high]);\n    return (i + 1);\n}\n\nvoid quickSort(vector<int>& arr, int low, int high) {\n    if (low < high) {\n        // pi la chi so noi chot dung dung vi tri\n        int pi = partition(arr, low, high);\n\n        // Sap xep doc lap hai phan truoc va sau chot\n        quickSort(arr, low, pi - 1);\n        quickSort(arr, pi + 1, high);\n    }\n}\n\nint main() {\n    int n;\n    cout << \"Nhap so phan tu: \";\n    cin >> n;\n    vector<int> arr(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    quickSort(arr, 0, n - 1);\n\n    cout << \"Mang sau khi sap xep: \";\n    for (int x : arr) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
      output: "Nhap so phan tu: 6\nNhap cac phan tu: 10 7 8 9 1 5\nMang sau khi sap xep: 1 5 7 8 9 10",
      explanation: "Quick Sort có độ phức tạp trung bình là O(N log N), nhanh hơn hầu hết các thuật toán khác trong thực tế. Hướng dẫn khai báo: int pivot = arr[high]; Việc chọn chốt ảnh hưởng lớn đến hiệu suất. Nếu chốt luôn là phần tử lớn nhất hoặc nhỏ nhất, độ phức tạp có thể lên tới O(N^2). Hàm partition() là 'trái tim' của thuật toán, nó đảm bảo sau mỗi bước, ít nhất một phần tử (chốt) đã nằm đúng vị trí tuyệt đối của nó trong mảng đã sắp xếp.",
      simpleExplanation: "Quick Sort giống như việc bạn phân loại học sinh: chọn một bạn làm mốc, ai thấp hơn đứng sang trái, ai cao hơn đứng sang phải. Cứ làm thế mãi cho đến khi cả hàng được xếp theo chiều cao.",
      whenToUse: "Dùng khi cần tốc độ sắp xếp nhanh nhất trong thực tế và không quá quan trọng tính ổn định (stability) của thuật toán.",
      commonMistakes: "1. Chọn chốt không tốt dẫn đến hiệu suất kém.\n2. Sai chỉ số trong hàm partition (đặc biệt là biến i và j).\n3. Quên điều kiện dừng của đệ quy (low < high).",
      quickTips: "Để tránh trường hợp xấu nhất O(N^2), bạn có thể chọn chốt ngẫu nhiên (Randomized Quick Sort) hoặc chọn trung vị của 3 phần tử!",
      steps: [
        { line: 8, explanation: "Chọn phần tử cuối cùng làm mốc để phân chia mảng." },
        { line: 15, explanation: "Hoán đổi các phần tử nhỏ hơn mốc về phía bên trái." },
        { line: 25, explanation: "Tìm vị trí phân vùng để tiếp tục chia nhỏ bài toán." }
      ]
    },
    quizzes: generateQuizzes("algo_25", "Sắp xếp nhanh (Quick Sort)"),
    practices: generatePractices("algo_25", "Sắp xếp nhanh (Quick Sort)")
  },
  {
    id: "algo_26",
    title: "Sắp xếp vun đống (Heap Sort)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang xây dựng một kim tự tháp số. Ở trên đỉnh luôn là con số lớn nhất. Mỗi khi bạn lấy con số ở đỉnh ra để cất vào kho, bạn lại phải sắp xếp lại kim tự tháp để con số lớn nhất còn lại leo lên đỉnh. Bằng cách này, bạn luôn lấy được các con số theo thứ tự từ lớn đến bé. Đây chính là cách Heap Sort sử dụng cấu trúc dữ liệu Heap để sắp xếp mảng!",
      concept: "Heap Sort là thuật toán sắp xếp dựa trên cấu trúc dữ liệu Max Heap. Một Max Heap là một cây nhị phân hoàn chỉnh mà trong đó giá trị của nút cha luôn lớn hơn hoặc bằng giá trị của các nút con.",
      example: "Mảng: [12, 11, 13, 5, 6, 7]\n1. Xây dựng Max Heap: [13, 11, 12, 5, 6, 7]\n2. Đổi chỗ đỉnh (13) với phần tử cuối (7), sau đó vun đống lại.\n3. Lặp lại cho đến khi mảng được sắp xếp.",
      idea: "1. Xây dựng một Max Heap từ dữ liệu đầu vào.\n2. Tại bước này, phần tử lớn nhất nằm ở gốc của Heap. Hoán đổi nó với phần tử cuối cùng của mảng.\n3. Giảm kích thước của Heap đi 1 và gọi hàm heapify() cho gốc để duy trì tính chất Max Heap.\n4. Lặp lại các bước trên cho đến khi kích thước Heap bằng 1.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n// Ham de vun dong mot cay con co goc tai i\nvoid heapify(vector<int>& arr, int n, int i) {\n    int largest = i; // Khoi tao largest la goc\n    int l = 2 * i + 1; // trai = 2*i + 1\n    int r = 2 * i + 2; // phai = 2*i + 2\n\n    // Neu con trai lon hon goc\n    if (l < n && arr[l] > arr[largest])\n        largest = l;\n\n    // Neu con phai lon hon largest hien tai\n    if (r < n && arr[r] > arr[largest])\n        largest = r;\n\n    // Neu largest khong phai la goc\n    if (largest != i) {\n        swap(arr[i], arr[largest]);\n\n        // De quy vun dong cay con bi anh huong\n        heapify(arr, n, largest);\n    }\n}\n\nvoid heapSort(vector<int>& arr) {\n    int n = arr.size();\n\n    // Xay dung heap (sap xep lai mang)\n    for (int i = n / 2 - 1; i >= 0; i--)\n        heapify(arr, n, i);\n\n    // Trich xuat tung phan tu tu heap\n    for (int i = n - 1; i > 0; i--) {\n        // Di chuyen goc hien tai den cuoi mang\n        swap(arr[0], arr[i]);\n\n        // goi ham heapify tren heap da giam kich thuoc\n        heapify(arr, i, 0);\n    }\n}\n\nint main() {\n    int n;\n    cout << \"Nhap so phan tu: \";\n    cin >> n;\n    vector<int> arr(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    heapSort(arr);\n\n    cout << \"Mang sau khi sap xep: \";\n    for (int x : arr) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
      output: "Nhap so phan tu: 6\nNhap cac phan tu: 12 11 13 5 6 7\nMang sau khi sap xep: 5 6 7 11 12 13",
      explanation: "Heap Sort có độ phức tạp O(N log N) trong mọi trường hợp và là thuật toán sắp xếp tại chỗ (in-place), không tốn thêm bộ nhớ phụ như Merge Sort. Hướng dẫn khai báo: int l = 2 * i + 1; Đây là cách xác định vị trí con trái trong mảng biểu diễn cây nhị phân. Hàm heapify() đảm bảo tính chất của Heap luôn được duy trì. Mặc dù Quick Sort thường nhanh hơn trên dữ liệu thực tế, Heap Sort lại có ưu điểm là đảm bảo hiệu suất ổn định ngay cả trong trường hợp xấu nhất.",
      simpleExplanation: "Heap Sort giống như một cuộc thi đấu loại trực tiếp: người giỏi nhất luôn leo lên đỉnh, sau khi người đó nhận giải (được đưa ra cuối mảng), chúng ta lại tổ chức đấu lại để tìm người giỏi thứ hai.",
      whenToUse: "Dùng khi cần đảm bảo độ phức tạp O(N log N) mà không muốn tốn thêm bộ nhớ, hoặc khi cần tìm K phần tử lớn nhất/nhỏ nhất trong một luồng dữ liệu.",
      commonMistakes: "1. Sai công thức tính chỉ số con trái, con phải hoặc nút cha.\n2. Quên gọi heapify sau khi hoán đổi phần tử gốc.\n3. Xây dựng heap bắt đầu từ sai vị trí (phải bắt đầu từ n/2 - 1).",
      quickTips: "Cấu trúc Heap còn được dùng để cài đặt Hàng đợi ưu tiên (Priority Queue), một công cụ cực kỳ quan trọng trong các thuật toán đồ thị!",
      steps: [
        { line: 34, explanation: "Xây dựng cấu trúc Max Heap từ mảng ban đầu." },
        { line: 39, explanation: "Đưa phần tử lớn nhất về cuối mảng và thu nhỏ Heap." },
        { line: 7, explanation: "Hàm heapify duy trì tính chất của Heap tại mỗi bước." }
      ]
    },
    quizzes: generateQuizzes("algo_26", "Sắp xếp vun đống (Heap Sort)"),
    practices: generatePractices("algo_26", "Sắp xếp vun đống (Heap Sort)")
  },
  {
    id: "algo_27",
    title: "Tìm kiếm nhị phân (Binary Search)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang tìm một từ trong cuốn từ điển dày 1000 trang. Thay vì lật từng trang từ đầu, bạn mở ngay trang giữa. Nếu từ bạn tìm nằm ở phía sau, bạn bỏ qua 500 trang đầu. Bạn lại mở trang giữa của 500 trang còn lại... Cứ thế, chỉ sau khoảng 10 lần lật, bạn sẽ tìm thấy từ mình cần. Đây chính là sức mạnh của Tìm kiếm nhị phân: chia để trị để tìm kiếm cực nhanh!",
      concept: "Tìm kiếm nhị phân (Binary Search) là thuật toán tìm kiếm hiệu quả trên mảng đã được sắp xếp. Nó hoạt động bằng cách liên tục chia đôi khoảng tìm kiếm. Nếu giá trị cần tìm nhỏ hơn phần tử ở giữa, khoảng tìm kiếm mới sẽ là nửa bên trái, ngược lại là nửa bên phải.",
      example: "Mảng đã sắp xếp: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], tìm X = 23.\n1. Mid = 16. 23 > 16, xét nửa phải [23, 38, 56, 72, 91].\n2. Mid = 56. 23 < 56, xét nửa trái [23, 38].\n3. Mid = 23. Tìm thấy!",
      idea: "Duy trì hai biến 'low' và 'high' đại diện cho phạm vi tìm kiếm. Trong mỗi bước, tính 'mid = low + (high - low) / 2'. So sánh arr[mid] với target. Nếu bằng, trả về mid. Nếu nhỏ hơn, cập nhật low = mid + 1. Nếu lớn hơn, cập nhật high = mid - 1.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint binarySearch(vector<int>& arr, int target) {\n    int low = 0, high = arr.size() - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n\n        if (arr[mid] == target)\n            return mid;\n        if (arr[mid] < target)\n            low = mid + 1;\n        else\n            high = mid - 1;\n    }\n    return -1; // Khong tim thay\n}\n\nint main() {\n    int n, target;\n    cout << \"Nhap so phan tu (mang phai duoc sap xep): \";\n    cin >> n;\n    vector<int> arr(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    cout << \"Nhap gia tri can tim: \";\n    cin >> target;\n\n    int result = binarySearch(arr, target);\n    if (result != -1)\n        cout << \"Tim thay tai index: \" << result << endl;\n    else\n        cout << \"Khong tim thay trong mang.\" << endl;\n    return 0;\n}",
      output: "Nhap so phan tu: 10\nNhap cac phan tu: 2 5 8 12 16 23 38 56 72 91\nNhap gia tri can tim: 23\nTim thay tai index: 5",
      explanation: "Tìm kiếm nhị phân có độ phức tạp O(log N), cực kỳ nhanh so với O(N) của tìm kiếm tuyến tính. Hướng dẫn khai báo: int mid = low + (high - low) / 2; Cách tính này an toàn hơn (low + high) / 2 vì nó tránh được lỗi tràn số nguyên khi low và high đều rất lớn. Điều kiện tiên quyết bắt buộc là mảng phải được sắp xếp trước khi thực hiện tìm kiếm.",
      simpleExplanation: "Tìm kiếm nhị phân giống như trò chơi đoán số: tôi nghĩ một số từ 1 đến 100, bạn đoán 50, tôi nói 'lớn hơn', bạn đoán 75... Bạn luôn loại bỏ được một nửa số khả năng sau mỗi lần đoán.",
      whenToUse: "Dùng khi cần tìm kiếm phần tử trong một tập dữ liệu lớn đã được sắp xếp, hoặc khi cần tìm ranh giới (phần tử đầu tiên/cuối cùng) thỏa mãn một điều kiện nào đó.",
      commonMistakes: "1. Quên sắp xếp mảng trước khi tìm kiếm.\n2. Sai điều kiện vòng lặp (dùng low < high thay vì low <= high).\n3. Tính mid sai dẫn đến vòng lặp vô tận (ví dụ low = mid thay vì low = mid + 1).",
      quickTips: "Trong C++, bạn có thể dùng các hàm có sẵn như binary_search, lower_bound, upper_bound trong thư viện <algorithm> để tìm kiếm nhị phân cực nhanh!",
      steps: [
        { line: 9, explanation: "Tính chỉ số ở giữa để chia đôi phạm vi tìm kiếm." },
        { line: 14, explanation: "Thu hẹp phạm vi sang nửa bên phải nếu giá trị ở giữa nhỏ hơn mục tiêu." },
        { line: 16, explanation: "Thu hẹp phạm vi sang nửa bên trái nếu giá trị ở giữa lớn hơn mục tiêu." }
      ]
    },
    quizzes: generateQuizzes("algo_27", "Tìm kiếm nhị phân (Binary Search)"),
    practices: generatePractices("algo_27", "Tìm kiếm nhị phân (Binary Search)")
  },
  {
    id: "algo_28",
    title: "Tìm kiếm nhị phân trên kết quả",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang muốn tìm chiều cao tối đa của một cái rào chắn sao cho nó không che khuất tầm nhìn của hàng xóm, nhưng vẫn đảm bảo sự riêng tư. Bạn không biết con số chính xác, nhưng bạn biết nếu chiều cao 1m là được, thì có thể 1.1m cũng được. Nếu 2m là quá cao, thì 2.1m chắc chắn cũng quá cao. Bạn thử ở giữa (1.5m) và cứ thế thu hẹp phạm vi cho đến khi tìm được con số tối ưu nhất. Đây chính là tìm kiếm nhị phân trên không gian kết quả!",
      concept: "Tìm kiếm nhị phân trên kết quả (Binary Search on Answer) được áp dụng khi chúng ta cần tìm một giá trị X tối ưu (lớn nhất hoặc nhỏ nhất) thỏa mãn một điều kiện nào đó, và điều kiện này có tính chất đơn điệu (nếu X thỏa mãn thì X-1 cũng thỏa mãn, hoặc ngược lại).",
      example: "Bài toán 'Chặt gỗ': Có các cây độ dài [4, 42, 40, 26, 46], cần lấy ít nhất 20m gỗ. Tìm chiều cao đặt máy cưa tối đa.\nThử H=20: Lấy được (42-20)+(40-20)+(26-20)+(46-20) = 22+20+6+26 = 74m (Dư, có thể nâng H lên).\nThử H=30: Lấy được (42-30)+(40-30)+(46-30) = 12+10+16 = 38m (Vẫn dư)...\nKết quả tối ưu: H=36.",
      idea: "Xác định phạm vi kết quả [min_ans, max_ans]. Trong mỗi bước, chọn mid = (min_ans + max_ans) / 2. Viết một hàm check(mid) để kiểm tra xem với giá trị mid này có thỏa mãn yêu cầu đề bài hay không. Nếu có, ta ghi nhận kết quả và thử tìm giá trị tốt hơn ở nửa còn lại.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n// Ham kiem tra xem voi chieu cao h, ta co lay du k met go khong\nbool check(const vector<int>& trees, int n, int k, int h) {\n    long long sum = 0;\n    for (int i = 0; i < n; i++) {\n        if (trees[i] > h) sum += (trees[i] - h);\n    }\n    return sum >= k;\n}\n\nint main() {\n    int n, k;\n    cout << \"Nhap so cay va luong go can thiet: \";\n    cin >> n >> k;\n    vector<int> trees(n);\n    int max_h = 0;\n    cout << \"Nhap chieu cao cac cay: \";\n    for (int i = 0; i < n; i++) {\n        cin >> trees[i];\n        max_h = max(max_h, trees[i]);\n    }\n\n    int low = 0, high = max_h, ans = 0;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (check(trees, n, k, mid)) {\n            ans = mid; // Luu lai ket qua tam thoi\n            low = mid + 1; // Thu nang chieu cao len\n        } else {\n            high = mid - 1; // Phai ha chieu cao xuong\n        }\n    }\n\n    cout << \"Chieu cao dat may cua toi da: \" << ans << endl;\n    return 0;\n}",
      output: "Nhap so cay va luong go can thiet: 5 20\nNhap chieu cao cac cay: 4 42 40 26 46\nChieu cao dat may cua toi da: 36",
      explanation: "Kỹ thuật này biến một bài toán 'tìm kiếm tối ưu' thành một chuỗi các bài toán 'kiểm tra tính đúng đắn'. Hướng dẫn khai báo: bool check(..., int h); Hàm check() thường có độ phức tạp O(N). Vì chúng ta gọi nó log(Range) lần, tổng độ phức tạp là O(N * log(Range)). Đây là một kỹ thuật cực kỳ mạnh mẽ trong các kỳ thi học sinh giỏi để giải quyết các bài toán tối ưu phức tạp.",
      simpleExplanation: "Tìm kiếm nhị phân trên kết quả giống như việc bạn thử độ nóng của nước: bạn không biết nhiệt độ chính xác mình thích, nhưng bạn biết nếu 40 độ là lạnh thì 39 độ cũng lạnh, nếu 50 độ là nóng thì 51 độ cũng nóng. Bạn cứ thử ở giữa cho đến khi vừa ý.",
      whenToUse: "Dùng khi bài toán yêu cầu tìm giá trị 'lớn nhất của cái nhỏ nhất' hoặc 'nhỏ nhất của cái lớn nhất', và hàm kiểm tra điều kiện dễ cài đặt.",
      commonMistakes: "1. Xác định sai phạm vi low và high ban đầu.\n2. Hàm check() cài đặt sai logic hoặc bị tràn số (cần dùng long long cho tổng).\n3. Nhầm lẫn giữa việc tìm giá trị lớn nhất (low = mid + 1) và nhỏ nhất (high = mid - 1).",
      quickTips: "Nếu kết quả là số thực, hãy dùng vòng lặp for khoảng 100 lần thay vì while (low <= high) để đạt độ chính xác cực cao!",
      steps: [
        { line: 7, explanation: "Hàm kiểm tra xem một giá trị cụ thể có thỏa mãn yêu cầu đề bài không." },
        { line: 32, explanation: "Nếu thỏa mãn, lưu lại và cố gắng tìm một giá trị tốt hơn (cao hơn)." },
        { line: 35, explanation: "Nếu không thỏa mãn, bắt buộc phải giảm giá trị xuống." }
      ]
    },
    quizzes: generateQuizzes("algo_28", "Tìm kiếm nhị phân trên kết quả"),
    practices: generatePractices("algo_28", "Tìm kiếm nhị phân trên kết quả")
  },
  {
    id: "algo_29",
    title: "Hai con trỏ (Two Pointers)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn và một người bạn đang đứng ở hai đầu của một cây cầu. Cả hai cùng đi bộ vào giữa để tìm một điểm mà tổng quãng đường hai người đã đi bằng đúng chiều dài cây cầu. Hoặc bạn đang tìm hai số trong một danh sách đã sắp xếp sao cho tổng của chúng bằng một số X. Thay vì thử mọi cặp (tốn O(N^2)), bạn chỉ cần hai 'con trỏ' tiến lùi nhịp nhàng (tốn O(N)). Đó chính là sự kỳ diệu của kỹ thuật Hai con trỏ!",
      concept: "Kỹ thuật Hai con trỏ (Two Pointers) thường được sử dụng trên mảng hoặc danh sách liên kết. Nó sử dụng hai biến chỉ số (thường là left và right) để duyệt qua dữ liệu theo một hướng hoặc từ hai đầu vào giữa, giúp giảm độ phức tạp thời gian từ O(N^2) xuống O(N).",
      example: "Tìm cặp số trong mảng đã sắp xếp [1, 2, 4, 6, 8, 10] có tổng bằng 10.\n1. L=1, R=10. Tổng=11 (Lớn quá, giảm R).\n2. L=1, R=8. Tổng=9 (Nhỏ quá, tăng L).\n3. L=2, R=8. Tổng=10. Tìm thấy!",
      idea: "Khởi tạo left = 0 và right = n - 1. Trong mỗi bước, tính tổng arr[left] + arr[right]. Nếu tổng bằng target, ta tìm được kết quả. Nếu tổng nhỏ hơn target, ta tăng left để tăng tổng. Nếu tổng lớn hơn target, ta giảm right để giảm tổng. Lặp lại cho đến khi left >= right.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid findPair(vector<int>& arr, int target) {\n    int left = 0, right = arr.size() - 1;\n    bool found = false;\n\n    while (left < right) {\n        int currentSum = arr[left] + arr[right];\n        if (currentSum == target) {\n            cout << \"Tim thay cap: \" << arr[left] << \" + \" << arr[right] << \" = \" << target << endl;\n            found = true;\n            left++; right--; // Tiep tuc tim cap khac neu co\n        } else if (currentSum < target) {\n            left++;\n        } else {\n            right--;\n        }\n    }\n\n    if (!found) cout << \"Khong tim thay cap nao thoa man.\" << endl;\n}\n\nint main() {\n    int n, target;\n    cout << \"Nhap so phan tu (mang phai duoc sap xep): \";\n    cin >> n;\n    vector<int> arr(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    cout << \"Nhap tong muc tieu: \";\n    cin >> target;\n\n    findPair(arr, target);\n    return 0;\n}",
      output: "Nhap so phan tu: 6\nNhap cac phan tu: 1 2 4 6 8 10\nNhap tong muc tieu: 10\nTim thay cap: 2 + 8 = 10\nTim thay cap: 4 + 6 = 10",
      explanation: "Kỹ thuật Hai con trỏ cực kỳ hiệu quả vì nó chỉ duyệt qua mảng đúng một lần (O(N)). Hướng dẫn khai báo: while (left < right); Điều kiện này đảm bảo hai con trỏ không vượt qua nhau. Kỹ thuật này yêu cầu mảng phải được sắp xếp trước. Nếu mảng chưa sắp xếp, bạn cần tốn thêm O(N log N) để sắp xếp nó, nhưng tổng thể vẫn nhanh hơn O(N^2).",
      simpleExplanation: "Hai con trỏ giống như việc bạn dùng hai ngón tay để dò tìm trên một thước kẻ: một ngón ở đầu, một ngón ở cuối, bạn di chuyển chúng vào giữa cho đến khi tìm được vị trí mong muốn.",
      whenToUse: "Dùng khi cần tìm cặp phần tử, mảng con, hoặc xử lý các bài toán liên quan đến đối xứng (palindrome) trên mảng đã sắp xếp hoặc chuỗi.",
      commonMistakes: "1. Quên sắp xếp mảng trước khi dùng hai con trỏ.\n2. Sai điều kiện dừng (left < right hay left <= right tùy bài toán).\n3. Quên cập nhật con trỏ bên trong vòng lặp dẫn đến vòng lặp vô tận.",
      quickTips: "Kỹ thuật này còn có biến thể 'con trỏ nhanh - con trỏ chậm' (Fast and Slow Pointers) rất hữu ích để phát hiện chu trình trong danh sách liên kết!",
      steps: [
        { line: 7, explanation: "Khởi tạo hai con trỏ ở hai đầu của mảng đã sắp xếp." },
        { line: 17, explanation: "Tăng con trỏ trái để làm tăng tổng hiện tại." },
        { line: 19, explanation: "Giảm con trỏ phải để làm giảm tổng hiện tại." }
      ]
    },
    quizzes: generateQuizzes("algo_29", "Hai con trỏ (Two Pointers)"),
    practices: generatePractices("algo_29", "Hai con trỏ (Two Pointers)")
  },
  {
    id: "algo_30",
    title: "Cửa sổ trượt (Sliding Window)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang nhìn qua một khung cửa sổ nhỏ trên một đoàn tàu đang chạy. Tại mỗi thời điểm, bạn chỉ thấy được một vài toa tàu. Khi đoàn tàu tiến lên, một toa mới xuất hiện ở bên phải và một toa cũ biến mất ở bên trái. Thay vì phải đếm lại tất cả các toa bạn đang thấy, bạn chỉ cần lấy tổng cũ, cộng thêm toa mới và trừ đi toa vừa khuất. Đây chính là cách Cửa sổ trượt giúp chúng ta xử lý mảng cực kỳ hiệu quả!",
      concept: "Kỹ thuật Cửa sổ trượt (Sliding Window) được sử dụng để giải quyết các bài toán trên mảng hoặc chuỗi, đặc biệt là các bài toán liên quan đến mảng con liên tiếp. Nó giúp tránh việc tính toán lặp lại bằng cách tận dụng kết quả của cửa sổ trước đó.",
      example: "Tìm tổng lớn nhất của mảng con độ dài 3 trong mảng [2, 1, 5, 1, 3, 2].\n1. Cửa sổ đầu [2, 1, 5], tổng = 8.\n2. Trượt sang phải: bỏ 2, thêm 1. Tổng = 8 - 2 + 1 = 7.\n3. Trượt tiếp: bỏ 1, thêm 3. Tổng = 7 - 1 + 3 = 9.\nKết quả: 9.",
      idea: "1. Tính kết quả cho cửa sổ đầu tiên (k phần tử đầu).\n2. Duyệt từ phần tử thứ k đến cuối mảng.\n3. Với mỗi bước, cập nhật kết quả bằng cách thêm phần tử mới vào bên phải và loại bỏ phần tử cũ ở bên trái cửa sổ.\n4. Cập nhật giá trị tối ưu (max/min) sau mỗi lần trượt.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint maxSubarraySum(vector<int>& arr, int k) {\n    int n = arr.size();\n    if (n < k) return -1;\n\n    int window_sum = 0;\n    for (int i = 0; i < k; i++) window_sum += arr[i];\n\n    int max_sum = window_sum;\n    for (int i = k; i < n; i++) {\n        window_sum += arr[i] - arr[i - k];\n        max_sum = max(max_sum, window_sum);\n    }\n\n    return max_sum;\n}\n\nint main() {\n    int n, k;\n    cout << \"Nhap so phan tu va do dai cua so k: \";\n    cin >> n >> k;\n    vector<int> arr(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    int result = maxSubarraySum(arr, k);\n    if (result != -1)\n        cout << \"Tong lon nhat cua mang con do dai \" << k << \" la: \" << result << endl;\n    else\n        cout << \"Do dai k khong hop le.\" << endl;\n    return 0;\n}",
      output: "Nhap so phan tu va do dai cua so k: 6 3\nNhap cac phan tu: 2 1 5 1 3 2\nTong lon nhat cua mang con do dai 3 la: 9",
      explanation: "Cửa sổ trượt biến một bài toán O(N*K) thành O(N). Hướng dẫn khai báo: window_sum += arr[i] - arr[i - k]; Đây là dòng code quan trọng nhất, nó thể hiện việc 'trượt' cửa sổ: thêm phần tử mới arr[i] và bớt phần tử cũ arr[i-k]. Kỹ thuật này cực kỳ hữu ích cho các bài toán tìm mảng con thỏa mãn điều kiện về tổng, độ dài, hoặc chứa các ký tự duy nhất.",
      simpleExplanation: "Cửa sổ trượt giống như việc bạn tính tiền hóa đơn: thay vì cộng lại tất cả các món mỗi ngày, bạn chỉ cần lấy tổng hôm qua, cộng thêm món mới mua hôm nay và trừ đi món đã mua từ k ngày trước.",
      whenToUse: "Dùng cho các bài toán yêu cầu tìm mảng con liên tiếp, chuỗi con liên tiếp thỏa mãn một điều kiện nào đó (tổng, trung bình, số lượng phần tử phân biệt...).",
      commonMistakes: "1. Sai chỉ số khi loại bỏ phần tử cũ (arr[i-k]).\n2. Không xử lý trường hợp mảng có ít hơn k phần tử.\n3. Quên cập nhật giá trị tối ưu (max_sum) sau mỗi bước trượt.",
      quickTips: "Cửa sổ trượt có hai loại: cửa sổ cố định (độ dài k không đổi) và cửa sổ linh hoạt (độ dài thay đổi dựa trên điều kiện). Hãy xác định đúng loại trước khi cài đặt!",
      steps: [
        { line: 11, explanation: "Tính tổng cho cửa sổ đầu tiên gồm k phần tử." },
        { line: 15, explanation: "Cập nhật tổng bằng cách thêm phần tử mới và loại bỏ phần tử cũ nhất." },
        { line: 16, explanation: "Lưu lại giá trị tổng lớn nhất tìm được sau mỗi lần trượt." }
      ]
    },
    quizzes: generateQuizzes("algo_30", "Cửa sổ trượt (Sliding Window)"),
    practices: generatePractices("algo_30", "Cửa sổ trượt (Sliding Window)")
  },
  {
    id: "algo_31",
    title: "Mảng cộng dồn (Prefix Sum)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn là một kế toán đang quản lý doanh thu hàng ngày của một cửa hàng. Chủ cửa hàng thường xuyên hỏi bạn: 'Tổng doanh thu từ ngày thứ 5 đến ngày thứ 100 là bao nhiêu?'. Thay vì mỗi lần lại phải lôi sổ ra cộng từ ngày 5 đến 100 (tốn O(N)), bạn chuẩn bị sẵn một cuốn sổ 'tổng tích lũy'. Tại mỗi ngày, bạn ghi lại tổng doanh thu từ ngày đầu tiên đến ngày đó. Bây giờ, bạn chỉ cần một phép trừ duy nhất để trả lời chủ cửa hàng trong nháy mắt (tốn O(1)). Đó chính là sức mạnh của Mảng cộng dồn!",
      concept: "Mảng cộng dồn (Prefix Sum) là một mảng P trong đó P[i] lưu tổng của các phần tử từ chỉ số 0 đến i của mảng gốc A. Công thức: P[i] = A[0] + A[1] + ... + A[i]. Tổng các phần tử trong đoạn [L, R] được tính bằng: P[R] - P[L-1].",
      example: "Mảng A: [2, 4, 6, 8, 10]\nMảng Prefix Sum P: [2, 6, 12, 20, 30]\nTính tổng từ index 1 đến 3 (4+6+8=18):\nP[3] - P[0] = 20 - 2 = 18. Chính xác!",
      idea: "1. Khởi tạo mảng P có cùng kích thước với mảng A (hoặc lớn hơn 1 để dễ xử lý index 0).\n2. P[0] = A[0].\n3. Duyệt từ i = 1 đến n-1: P[i] = P[i-1] + A[i].\n4. Để tính tổng đoạn [L, R]: kết quả là P[R] - (L > 0 ? P[L-1] : 0).",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, q;\n    cout << \"Nhap so phan tu va so truy van: \";\n    cin >> n >> q;\n    vector<int> a(n);\n    vector<long long> prefix(n);\n\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) {\n        cin >> a[i];\n        if (i == 0) prefix[i] = a[i];\n        else prefix[i] = prefix[i - 1] + a[i];\n    }\n\n    while (q--) {\n        int l, r;\n        cout << \"Nhap khoang [L, R] (0-indexed): \";\n        cin >> l >> r;\n        long long sum = prefix[r];\n        if (l > 0) sum -= prefix[l - 1];\n        cout << \"Tong trong khoang [\" << l << \", \" << r << \"] la: \" << sum << endl;\n    }\n\n    return 0;\n}",
      output: "Nhap so phan tu va so truy van: 5 2\nNhap cac phan tu: 2 4 6 8 10\nNhap khoang [L, R]: 1 3\nTong trong khoang [1, 3] la: 18\nNhap khoang [L, R]: 0 4\nTong trong khoang [0, 4] la: 30",
      explanation: "Mảng cộng dồn giúp trả lời các câu hỏi về tổng đoạn trong thời gian hằng số O(1) sau khi đã tốn O(N) để tiền xử lý. Hướng dẫn khai báo: prefix[i] = prefix[i - 1] + a[i]; Đây là công thức truy hồi để xây dựng mảng. Lưu ý sử dụng kiểu long long cho mảng prefix để tránh tràn số nếu tổng các phần tử lớn. Kỹ thuật này cũng có thể mở rộng lên mảng 2 chiều (2D Prefix Sum).",
      simpleExplanation: "Mảng cộng dồn giống như việc bạn đọc sách: để biết bạn đã đọc bao nhiêu trang từ chương 3 đến chương 5, bạn chỉ cần lấy số trang ở cuối chương 5 trừ đi số trang ở cuối chương 2.",
      whenToUse: "Dùng khi có nhiều truy vấn tính tổng các phần tử trong một khoảng [L, R] trên một mảng cố định (không thay đổi giá trị).",
      commonMistakes: "1. Sai sót khi xử lý chỉ số L = 0 (dẫn đến truy cập prefix[-1]).\n2. Không sử dụng long long gây tràn số khi tổng mảng lớn.\n3. Nhầm lẫn giữa mảng gốc và mảng cộng dồn.",
      quickTips: "Bạn có thể khai báo mảng prefix có kích thước n+1 và để prefix[0] = 0. Khi đó tổng đoạn [L, R] (1-indexed) luôn là prefix[R] - prefix[L-1], không cần dùng if-else!",
      steps: [
        { line: 15, explanation: "Xây dựng mảng cộng dồn bằng cách cộng phần tử hiện tại với tổng các phần tử trước đó." },
        { line: 23, explanation: "Tính tổng đoạn [L, R] cực nhanh bằng một phép trừ duy nhất." }
      ]
    },
    quizzes: generateQuizzes("algo_31", "Mảng cộng dồn (Prefix Sum)"),
    practices: generatePractices("algo_31", "Mảng cộng dồn (Prefix Sum)")
  },
  {
    id: "algo_32",
    title: "Mảng hiệu (Difference Array)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang quản lý một dãy 100 bóng đèn. Chủ nhà yêu cầu bạn: 'Hãy tăng độ sáng của các bóng đèn từ số 10 đến số 50 lên 5 đơn vị'. Nếu bạn đi chỉnh từng bóng một, bạn sẽ tốn rất nhiều thời gian nếu chủ nhà yêu cầu thay đổi liên tục. Thay vào đó, bạn chỉ cần đánh dấu: 'Tại bóng số 10, độ sáng tăng 5' và 'Tại bóng số 51, độ sáng giảm 5'. Cuối cùng, bạn chỉ cần đi một lượt từ đầu đến cuối để cập nhật tất cả. Đó chính là ý tưởng thông minh của Mảng hiệu!",
      concept: "Mảng hiệu (Difference Array) là kỹ thuật giúp cập nhật giá trị của một đoạn [L, R] trong mảng (cộng thêm một giá trị V) chỉ trong O(1). Sau khi thực hiện tất cả các cập nhật, ta dùng mảng cộng dồn để khôi phục lại mảng gốc trong O(N).",
      example: "Mảng A ban đầu: [0, 0, 0, 0, 0]. Cần cộng 3 vào đoạn [1, 3].\n1. Mảng hiệu D: D[1] += 3, D[4] -= 3. D = [0, 3, 0, 0, -3].\n2. Khôi phục bằng Prefix Sum: [0, 0+3, 3+0, 3+0, 3-3] = [0, 3, 3, 3, 0].\nKết quả: Đoạn [1, 3] đã được cộng thêm 3!",
      idea: "1. Khởi tạo mảng hiệu D với tất cả phần tử bằng 0.\n2. Với mỗi yêu cầu cộng V vào đoạn [L, R]: D[L] += V và D[R+1] -= V.\n3. Sau khi xong tất cả yêu cầu, mảng kết quả A[i] = D[0] + D[1] + ... + D[i] (chính là mảng cộng dồn của D).",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, q;\n    cout << \"Nhap so phan tu va so yeu cau cap nhat: \";\n    cin >> n >> q;\n    vector<int> diff(n + 1, 0);\n\n    while (q--) {\n        int l, r, v;\n        cout << \"Nhap [L, R] va gia tri V can cong: \";\n        cin >> l >> r >> v;\n        diff[l] += v;\n        if (r + 1 < n) diff[r + 1] -= v;\n    }\n\n    cout << \"Mang sau khi cap nhat tat ca: \";\n    int current_val = 0;\n    for (int i = 0; i < n; i++) {\n        current_val += diff[i];\n        cout << current_val << \" \";\n    }\n    cout << endl;\n\n    return 0;\n}",
      output: "Nhap so phan tu va so yeu cau: 5 2\nNhap [L, R] va V: 1 3 5\nNhap [L, R] va V: 2 4 2\nMang sau khi cap nhat: 0 5 7 7 2",
      explanation: "Mảng hiệu cực kỳ mạnh mẽ khi bạn có hàng ngàn yêu cầu cập nhật đoạn nhưng chỉ cần biết kết quả cuối cùng một lần. Hướng dẫn khai báo: diff[l] += v; diff[r + 1] -= v; Kỹ thuật này biến thao tác cập nhật đoạn O(N) thành O(1). Lưu ý rằng mảng hiệu chỉ dùng để cập nhật, để lấy giá trị thực tế tại một vị trí, bạn phải tính tổng tích lũy từ đầu mảng đến vị trí đó.",
      simpleExplanation: "Mảng hiệu giống như việc bạn đặt biển báo giao thông: biển báo 'Bắt đầu đoạn đường 50km/h' và biển báo 'Hết đoạn đường 50km/h'. Bạn không cần cắm biển ở từng mét đường, tài xế chỉ cần nhìn biển đầu và biển cuối để biết tốc độ cần đi.",
      whenToUse: "Dùng khi có rất nhiều thao tác cập nhật giá trị trên một đoạn [L, R] và bạn chỉ cần truy xuất giá trị mảng sau khi tất cả các thao tác cập nhật đã hoàn thành.",
      commonMistakes: "1. Quên cập nhật tại vị trí R + 1 (dẫn đến việc cộng giá trị cho toàn bộ phần còn lại của mảng).\n2. Truy cập chỉ số R + 1 vượt quá kích thước mảng.\n3. Nhầm lẫn giữa mảng hiệu và mảng cộng dồn.",
      quickTips: "Mảng hiệu và Mảng cộng dồn là hai khái niệm nghịch đảo của nhau, giống như Đạo hàm và Nguyên hàm trong toán học vậy!",
      steps: [
        { line: 14, explanation: "Đánh dấu điểm bắt đầu của sự thay đổi giá trị trong mảng." },
        { line: 15, explanation: "Đánh dấu điểm kết thúc của sự thay đổi (tại vị trí R+1)." },
        { line: 20, explanation: "Khôi phục mảng gốc bằng cách tính tổng tích lũy của các thay đổi." }
      ]
    },
    quizzes: generateQuizzes("algo_32", "Mảng hiệu (Difference Array)"),
    practices: generatePractices("algo_32", "Mảng hiệu (Difference Array)")
  },
  {
    id: "algo_33",
    title: "Thuật toán Kadane",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang chơi một trò chơi đào vàng. Mỗi ô đất có thể chứa vàng (số dương) hoặc đá (số âm). Bạn chỉ được phép đào một đoạn đất liên tiếp. Làm sao để chọn được đoạn đất mang lại nhiều vàng nhất? Nếu bạn thử mọi đoạn, bạn sẽ kiệt sức (O(N^2)). Thuật toán Kadane giúp bạn đưa ra quyết định thông minh tại mỗi bước: 'Tôi nên tiếp tục đào tiếp từ đoạn cũ, hay nên bắt đầu một đoạn mới từ đây?'.",
      concept: "Thuật toán Kadane được sử dụng để tìm mảng con liên tiếp có tổng lớn nhất trong một mảng số nguyên. Nó hoạt động bằng cách duy trì tổng lớn nhất kết thúc tại vị trí hiện tại và tổng lớn nhất toàn cục.",
      example: "Mảng: [-2, 1, -3, 4, -1, 2, 1, -5, 4]\n1. Bắt đầu: max_so_far = -2, current_max = -2.\n2. Đến 1: current_max = max(1, -2+1) = 1. max_so_far = 1.\n3. Đến -3: current_max = max(-3, 1-3) = -2. max_so_far = 1.\n4. Đến 4: current_max = max(4, -2+4) = 4. max_so_far = 4.\n... Kết quả cuối cùng là 6 (đoạn [4, -1, 2, 1]).",
      idea: "Duyệt qua mảng một lần. Tại mỗi phần tử, ta quyết định: cộng phần tử đó vào tổng hiện tại (current_max) hoặc bắt đầu một tổng mới từ chính phần tử đó. Sau đó cập nhật tổng lớn nhất toàn cục (max_so_far).",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nlong long kadane(vector<int>& arr) {\n    long long max_so_far = arr[0];\n    long long current_max = arr[0];\n\n    for (size_t i = 1; i < arr.size(); i++) {\n        current_max = max((long long)arr[i], current_max + arr[i]);\n        max_so_far = max(max_so_far, current_max);\n    }\n    return max_so_far;\n}\n\nint main() {\n    int n;\n    cout << \"Nhap so phan tu: \";\n    cin >> n;\n    vector<int> arr(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> arr[i];\n\n    cout << \"Tong mang con lon nhat la: \" << kadane(arr) << endl;\n    return 0;\n}",
      output: "Nhap so phan tu: 9\nNhap cac phan tu: -2 1 -3 4 -1 2 1 -5 4\nTong mang con lon nhat la: 6",
      explanation: "Thuật toán Kadane có độ phức tạp O(N), cực kỳ tối ưu. Hướng dẫn khai báo: current_max = max(arr[i], current_max + arr[i]); Đây là trái tim của thuật toán. Nếu current_max + arr[i] nhỏ hơn chính arr[i], điều đó có nghĩa là đoạn trước đó chỉ làm giảm giá trị, nên ta 'vứt bỏ' nó và bắt đầu đoạn mới từ arr[i]. Lưu ý: Nếu mảng toàn số âm, kết quả sẽ là số âm lớn nhất (số gần 0 nhất).",
      simpleExplanation: "Kadane giống như việc bạn đi nhặt tiền trên đường: nếu số tiền bạn đang cầm cộng với đồng tiền vừa thấy mà nhỏ hơn chính đồng tiền đó (vì bạn đang nợ quá nhiều), hãy vứt hết nợ đi và bắt đầu lại với đồng tiền mới.",
      whenToUse: "Dùng khi cần tìm mảng con liên tiếp có tổng lớn nhất trong mảng có cả số dương và số âm.",
      commonMistakes: "1. Khởi tạo max_so_far bằng 0 thay vì phần tử đầu tiên (sai nếu mảng toàn số âm).\n2. Không sử dụng long long dẫn đến tràn số khi tổng mảng lớn.\n3. Nhầm lẫn giữa mảng con liên tiếp và dãy con không liên tiếp.",
      quickTips: "Nếu bạn cần tìm cả vị trí bắt đầu và kết thúc của mảng con, hãy lưu lại chỉ số mỗi khi bạn bắt đầu một current_max mới hoặc cập nhật max_so_far!",
      steps: [
        { line: 11, explanation: "Quyết định: Tiếp tục đoạn cũ hay bắt đầu đoạn mới từ phần tử hiện tại." },
        { line: 12, explanation: "Cập nhật kỷ lục tổng lớn nhất tìm được từ trước đến nay." }
      ]
    },
    quizzes: generateQuizzes("algo_33", "Thuật toán Kadane"),
    practices: generatePractices("algo_33", "Thuật toán Kadane")
  },
  {
    id: "algo_34",
    title: "Phần tử đa số (Boyer-Moore)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng một cuộc bầu cử nơi một ứng cử viên chiếm hơn một nửa số phiếu. Thay vì phải đếm từng phiếu cho từng người, thuật toán Boyer-Moore sử dụng một chiến thuật 'đối kháng': nếu hai người bầu cho hai ứng cử viên khác nhau, họ sẽ 'tự loại' nhau. Cuối cùng, ứng cử viên còn trụ lại chính là người thắng cuộc. Đây là cách tìm phần tử đa số cực kỳ tiết kiệm bộ nhớ!",
      concept: "Thuật toán Boyer-Moore Majority Vote tìm phần tử xuất hiện nhiều hơn n/2 lần trong mảng. Nó chỉ sử dụng O(1) bộ nhớ phụ và O(N) thời gian.",
      example: "Mảng: [2, 2, 1, 1, 1, 2, 2]\n1. 2 xuất hiện: candidate=2, count=1.\n2. 2 xuất hiện: count=2.\n3. 1 xuất hiện: count=1 (loại nhau).\n4. 1 xuất hiện: count=0 (loại nhau).\n5. 1 xuất hiện: candidate=1, count=1.\n6. 2 xuất hiện: count=0.\n7. 2 xuất hiện: candidate=2, count=1.\nKết quả: 2.",
      idea: "Duyệt qua mảng, duy trì một ứng cử viên (candidate) và một biến đếm (count). Nếu count == 0, chọn phần tử hiện tại làm candidate. Nếu phần tử hiện tại giống candidate, tăng count. Nếu khác, giảm count. Sau một lượt, candidate là phần tử tiềm năng. Cần một lượt duyệt thứ hai để xác nhận nếu đề bài không đảm bảo luôn có phần tử đa số.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint findMajority(vector<int>& nums) {\n    int candidate = -1, count = 0;\n    for (int num : nums) {\n        if (count == 0) {\n            candidate = num;\n            count = 1;\n        } else if (num == candidate) {\n            count++;\n        } else {\n            count--;\n        }\n    }\n\n    // Buoc xac nhan (neu can thiet)\n    int actualCount = 0;\n    for (int num : nums) {\n        if (num == candidate) actualCount++;\n    }\n\n    if (actualCount > nums.size() / 2) return candidate;\n    return -1;\n}\n\nint main() {\n    int n;\n    cout << \"Nhap so phan tu: \";\n    cin >> n;\n    vector<int> nums(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> nums[i];\n\n    int result = findMajority(nums);\n    if (result != -1) cout << \"Phan tu da so la: \" << result << endl;\n    else cout << \"Khong co phan tu da so.\" << endl;\n    return 0;\n}",
      output: "Nhap so phan tu: 7\nNhap cac phan tu: 2 2 1 1 1 2 2\nPhan tu da so la: 2",
      explanation: "Thuật toán này cực kỳ hiệu quả về bộ nhớ (O(1)). Hướng dẫn khai báo: if (count == 0) candidate = num; Đây là lúc ta chọn một ứng cử viên mới khi các ứng cử viên trước đó đã bị loại hết. Lưu ý: Thuật toán chỉ đảm bảo tìm đúng nếu phần tử đa số thực sự tồn tại (chiếm > 50%). Nếu không, bước xác nhận cuối cùng là bắt buộc.",
      simpleExplanation: "Boyer-Moore giống như một trận chiến sinh tồn: mỗi khi hai phe khác nhau gặp nhau, họ cùng hy sinh. Phe nào đông hơn hẳn (chiếm hơn 50%) chắc chắn sẽ có người sống sót cuối cùng.",
      whenToUse: "Dùng khi cần tìm phần tử xuất hiện nhiều hơn n/2 lần trong một mảng lớn mà không muốn dùng Map (để tiết kiệm bộ nhớ).",
      commonMistakes: "1. Quên bước xác nhận cuối cùng khi đề bài không đảm bảo sự tồn tại của phần tử đa số.\n2. Nhầm lẫn giữa 'phần tử xuất hiện nhiều nhất' và 'phần tử đa số' (chiếm > 50%).",
      quickTips: "Có một phiên bản mở rộng của thuật toán này để tìm các phần tử xuất hiện nhiều hơn n/3 lần (Misra-Gries algorithm)!",
      steps: [
        { line: 8, explanation: "Chọn ứng cử viên mới khi số lượng phiếu bầu hiện tại về 0." },
        { line: 13, explanation: "Giảm số lượng phiếu bầu khi gặp một phần tử khác với ứng cử viên hiện tại." },
        { line: 23, explanation: "Kiểm tra lại xem ứng cử viên cuối cùng có thực sự chiếm hơn 50% số phiếu không." }
      ]
    },
    quizzes: generateQuizzes("algo_34", "Phần tử đa số (Boyer-Moore)"),
    practices: generatePractices("algo_34", "Phần tử đa số (Boyer-Moore)")
  },
  {
    id: "algo_35",
    title: "Thuật toán KMP",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang tìm một từ trong một cuốn sách dày. Nếu bạn so khớp từng chữ cái và thất bại ở chữ cái cuối cùng, bạn có muốn quay lại từ đầu và bắt đầu lại từ chữ cái thứ hai không? Chắc chắn là không! Thuật toán KMP (Knuth-Morris-Pratt) giúp bạn 'nhảy' qua những đoạn đã biết chắc chắn không khớp, dựa trên những gì bạn đã so khớp được trước đó. Nó cực kỳ thông minh và tiết kiệm thời gian!",
      concept: "Thuật toán KMP tìm kiếm sự xuất hiện của một chuỗi 'mẫu' (pattern) trong một chuỗi 'văn bản' (text). Nó sử dụng một mảng tiền xử lý (mảng LPS - Longest Proper Prefix which is also Suffix) để tránh việc so khớp lại các ký tự đã biết.",
      example: "Text: 'ABABDABACDABABCABAB', Pattern: 'ABABCABAB'\nKhi thất bại ở ký tự 'C', KMP biết rằng đoạn 'ABAB' trước đó đã khớp, và nó có thể nhảy thẳng đến vị trí tiếp theo mà không cần quay lại từ đầu.",
      idea: "1. Xây dựng mảng LPS cho pattern: LPS[i] là độ dài của tiền tố dài nhất đồng thời là hậu tố của pattern[0...i].\n2. Duyệt qua text với pattern. Khi có sự không khớp, thay vì lùi lại trong text, ta sử dụng mảng LPS để dịch chuyển pattern một cách tối ưu.",
      code: "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nvoid computeLPSArray(string pat, int M, vector<int>& lps) {\n    int len = 0; lps[0] = 0; int i = 1;\n    while (i < M) {\n        if (pat[i] == pat[len]) { len++; lps[i] = len; i++; }\n        else { if (len != 0) len = lps[len - 1]; else { lps[i] = 0; i++; } }\n    }\n}\n\nvoid KMPSearch(string pat, string txt) {\n    int M = pat.length(); int N = txt.length();\n    vector<int> lps(M);\n    computeLPSArray(pat, M, lps);\n    int i = 0, j = 0;\n    while (i < N) {\n        if (pat[j] == txt[i]) { j++; i++; }\n        if (j == M) {\n            cout << \"Tim thay mau tai index \" << i - j << endl;\n            j = lps[j - 1];\n        } else if (i < N && pat[j] != txt[i]) {\n            if (j != 0) j = lps[j - 1];\n            else i++;\n        }\n    }\n}\n\nint main() {\n    string txt, pat;\n    cout << \"Nhap van ban: \"; cin >> txt;\n    cout << \"Nhap mau can tim: \"; cin >> pat;\n    KMPSearch(pat, txt);\n    return 0;\n}",
      output: "Nhap van ban: ABABDABACDABABCABAB\nNhap mau can tim: ABABCABAB\nTim thay mau tai index 10",
      explanation: "KMP có độ phức tạp O(N + M), trong đó N là độ dài văn bản và M là độ dài mẫu. Hướng dẫn khai báo: j = lps[j - 1]; Đây là bước 'nhảy' thần thánh của KMP. Nó giúp ta không bao giờ phải lùi chỉ số i trong văn bản. Mảng LPS đóng vai trò như một 'bản đồ' chỉ dẫn pattern nên bắt đầu lại từ đâu khi gặp thất bại.",
      simpleExplanation: "KMP giống như việc bạn học từ lỗi lầm: nếu bạn đang ghép một bức tranh và thấy một mảnh không khớp, bạn không dỡ cả bức tranh ra làm lại, mà chỉ lùi lại đến đoạn gần nhất mà bạn chắc chắn là đúng.",
      whenToUse: "Dùng khi cần tìm kiếm chuỗi con trong một văn bản lớn một cách hiệu quả nhất, đặc biệt khi mẫu có nhiều đoạn lặp lại.",
      commonMistakes: "1. Xây dựng mảng LPS sai (đặc biệt là các chỉ số).\n2. Quên xử lý trường hợp j == M (đã tìm thấy mẫu) để tiếp tục tìm các vị trí khác.",
      quickTips: "Mảng LPS còn được gọi là 'hàm thất bại' (failure function). Hiểu rõ cách nó hoạt động là chìa khóa để làm chủ KMP!",
      steps: [
        { line: 6, explanation: "Tiền xử lý mẫu để tạo mảng LPS (Longest Proper Prefix which is also Suffix)." },
        { line: 20, explanation: "So khớp ký tự của văn bản và mẫu." },
        { line: 25, explanation: "Khi không khớp, sử dụng mảng LPS để 'nhảy' mẫu đến vị trí hợp lý tiếp theo." }
      ]
    },
    quizzes: generateQuizzes("algo_35", "Thuật toán KMP"),
    practices: generatePractices("algo_35", "Thuật toán KMP")
  },
  {
    id: "algo_36",
    title: "Thuật toán Rabin-Karp",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang tìm một người trong đám đông dựa trên dấu vân tay thay vì nhìn mặt. Việc so sánh dấu vân tay (mã băm) nhanh hơn nhiều so với việc nhìn kỹ từng nét mặt (so sánh từng ký tự). Nếu dấu vân tay khớp, bạn mới tiến lại gần để nhìn kỹ mặt người đó. Đó chính là cách Rabin-Karp hoạt động: sử dụng mã băm để tìm kiếm chuỗi con siêu tốc!",
      concept: "Thuật toán Rabin-Karp sử dụng mã băm (hashing) để tìm kiếm một hoặc nhiều mẫu trong một văn bản. Nó tính mã băm cho mẫu và cho từng cửa sổ trong văn bản. Nếu mã băm khớp, nó mới thực hiện so sánh ký tự để tránh 'xung đột băm' (hash collision).",
      example: "Text: 'GEEKS FOR GEEKS', Pattern: 'GEEK'\n1. Tính hash('GEEK').\n2. Tính hash cho 'GEEK', 'EEKS', 'EKS ', ...\n3. Khi hash('GEEK') ở text khớp hash(pattern), so sánh từng ký tự để xác nhận.",
      idea: "Sử dụng kỹ thuật 'Rolling Hash' để tính mã băm của cửa sổ tiếp theo từ mã băm của cửa sổ hiện tại trong O(1). Công thức: hash(kế) = (d * (hash(cũ) - txt[i] * h) + txt[i+m]) % q.",
      code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\n#define d 256 // So ky tu trong bo chu cai\n\nvoid search(string pat, string txt, int q) {\n    int M = pat.length(); int N = txt.length();\n    int i, j; int p = 0; int t = 0; int h = 1;\n\n    for (i = 0; i < M - 1; i++) h = (h * d) % q;\n\n    for (i = 0; i < M; i++) {\n        p = (d * p + pat[i]) % q;\n        t = (d * t + txt[i]) % q;\n    }\n\n    for (i = 0; i <= N - M; i++) {\n        if (p == t) {\n            for (j = 0; j < M; j++) if (txt[i + j] != pat[j]) break;\n            if (j == M) cout << \"Tim thay mau tai index \" << i << endl;\n        }\n        if (i < N - M) {\n            t = (d * (t - txt[i] * h) + txt[i + M]) % q;\n            if (t < 0) t = (t + q);\n        }\n    }\n}\n\nint main() {\n    string txt, pat;\n    int q = 101; // Mot so nguyen to lon\n    cout << \"Nhap van ban: \"; getline(cin, txt);\n    cout << \"Nhap mau can tim: \"; getline(cin, pat);\n    search(pat, txt, q);\n    return 0;\n}",
      output: "Nhap van ban: GEEKS FOR GEEKS\nNhap mau can tim: GEEK\nTim thay mau tai index 0\nTim thay mau tai index 10",
      explanation: "Rabin-Karp có độ phức tạp trung bình O(N + M), nhưng trường hợp xấu nhất có thể là O(N * M) nếu có quá nhiều xung đột băm. Hướng dẫn khai báo: t = (d * (t - txt[i] * h) + txt[i + M]) % q; Đây là công thức Rolling Hash, giúp tính mã băm mới cực nhanh. Việc chọn số nguyên tố q đủ lớn là rất quan trọng để giảm thiểu xung đột.",
      simpleExplanation: "Rabin-Karp giống như việc bạn tìm chìa khóa: thay vì thử từng chiếc chìa vào ổ, bạn chỉ thử những chiếc có cùng màu sắc (mã băm) với ổ khóa.",
      whenToUse: "Dùng khi cần tìm kiếm nhiều mẫu cùng lúc hoặc khi làm việc với các bài toán liên quan đến mã băm chuỗi.",
      commonMistakes: "1. Chọn số q không phải số nguyên tố hoặc quá nhỏ.\n2. Sai công thức Rolling Hash (đặc biệt là quên xử lý số âm sau khi modulo).\n3. Quên bước so sánh ký tự cuối cùng khi mã băm đã khớp.",
      quickTips: "Rabin-Karp rất mạnh mẽ trong việc phát hiện đạo văn (plagiarism detection) vì nó có thể tìm kiếm nhiều cụm từ cùng lúc hiệu quả!",
      steps: [
        { line: 12, explanation: "Tính giá trị h = d^(M-1) % q để dùng cho việc cập nhật mã băm." },
        { line: 20, explanation: "Nếu mã băm khớp, thực hiện so sánh từng ký tự để xác nhận kết quả." },
        { line: 25, explanation: "Cập nhật mã băm cho cửa sổ tiếp theo bằng kỹ thuật Rolling Hash." }
      ]
    },
    quizzes: generateQuizzes("algo_36", "Thuật toán Rabin-Karp"),
    practices: generatePractices("algo_36", "Thuật toán Rabin-Karp")
  },
  {
    id: "algo_37",
    title: "Z-Algorithm",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn có một chiếc gương soi. Tại mỗi vị trí trong chuỗi, bạn muốn biết đoạn văn bản bắt đầu từ đó 'giống' với đoạn văn bản ở đầu chuỗi (tiền tố) đến mức nào. Z-Algorithm giúp bạn tạo ra một 'mảng gương' (Z-array) cực nhanh, cho bạn biết độ dài của đoạn khớp dài nhất đó. Với mảng này, việc tìm kiếm chuỗi con trở nên dễ như trở bàn tay!",
      concept: "Z-Algorithm xây dựng mảng Z trong đó Z[i] là độ dài của chuỗi con dài nhất bắt đầu từ i mà cũng là tiền tố của chuỗi S. Nó hoạt động trong thời gian tuyến tính O(N).",
      example: "Chuỗi S = 'aabcaabx'\nMảng Z: [0, 1, 0, 0, 3, 1, 0, 0]\nZ[4] = 3 vì 'aab' (bắt đầu từ index 4) khớp với tiền tố 'aab' của chuỗi.",
      idea: "Duyệt qua chuỗi và duy trì một 'cửa sổ' [L, R] là đoạn khớp xa nhất về bên phải đã tìm được. Với mỗi vị trí i, nếu i > R, ta so khớp thủ công. Nếu i <= R, ta tận dụng giá trị đã tính trước đó trong mảng Z tại vị trí tương ứng (i - L) để tiết kiệm thời gian.",
      code: "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nvector<int> calculateZ(string s) {\n    int n = s.length();\n    vector<int> z(n, 0);\n    int l = 0, r = 0;\n    for (int i = 1; i < n; i++) {\n        if (i <= r) z[i] = min(r - i + 1, z[i - l]);\n        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;\n        if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }\n    }\n    return z;\n}\n\nvoid search(string text, string pattern) {\n    string concat = pattern + \"$\" + text;\n    vector<int> z = calculateZ(concat);\n    int m = pattern.length();\n    for (int i = 0; i < z.size(); i++) {\n        if (z[i] == m) cout << \"Tim thay mau tai index \" << i - m - 1 << endl;\n    }\n}\n\nint main() {\n    string text, pattern;\n    cout << \"Nhap van ban: \"; cin >> text;\n    cout << \"Nhap mau can tim: \"; cin >> pattern;\n    search(text, pattern);\n    return 0;\n}",
      output: "Nhap van ban: aabcaabx\nNhap mau can tim: aab\nTim thay mau tai index 0\nTim thay mau tai index 4",
      explanation: "Z-Algorithm có độ phức tạp O(N + M). Kỹ thuật ghép chuỗi `pattern + '$' + text` là một mẹo kinh điển: ký tự đặc biệt '$' đảm bảo mảng Z không bao giờ khớp vượt quá độ dài của pattern. Hướng dẫn khai báo: z[i] = min(r - i + 1, z[i - l]); Đây là dòng code tối ưu nhất, giúp tận dụng tính đối xứng đã biết để tránh so sánh lặp lại.",
      simpleExplanation: "Z-Algorithm giống như việc bạn dùng một mẫu giấy có ghi chữ để rà soát trên một tờ báo: tại mỗi vị trí, bạn ghi lại xem đoạn chữ trên báo giống với mẫu giấy của bạn được bao nhiêu chữ cái đầu tiên.",
      whenToUse: "Dùng khi cần tìm kiếm chuỗi con, tìm các đoạn lặp lại, hoặc giải quyết các bài toán liên quan đến tiền tố của chuỗi.",
      commonMistakes: "1. Quên ký tự ngăn cách '$' khi ghép chuỗi (dẫn đến kết quả sai nếu pattern xuất hiện liên tiếp).\n2. Sai sót trong việc cập nhật cửa sổ [L, R].\n3. Nhầm lẫn chỉ số khi truy xuất kết quả từ mảng Z.",
      quickTips: "Z-Algorithm thường dễ cài đặt và ít lỗi hơn KMP trong nhiều trường hợp. Hãy thử dùng nó nếu bạn thấy KMP quá phức tạp!",
      steps: [
        { line: 12, explanation: "Tận dụng giá trị Z đã tính trước đó nếu vị trí hiện tại nằm trong cửa sổ [L, R]." },
        { line: 13, explanation: "Tiếp tục so khớp thủ công để mở rộng giá trị Z nếu có thể." },
        { line: 14, explanation: "Cập nhật cửa sổ [L, R] nếu tìm được đoạn khớp xa hơn về bên phải." }
      ]
    },
    quizzes: generateQuizzes("algo_37", "Z-Algorithm"),
    practices: generatePractices("algo_37", "Z-Algorithm")
  },
  {
    id: "algo_38",
    title: "Bài toán Cái túi (Knapsack)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn là một tên trộm đột nhập vào một kho báu. Bạn có một cái túi chỉ chịu được trọng lượng tối đa là W. Trong kho có nhiều món đồ, mỗi món có giá trị và trọng lượng riêng. Bạn không thể lấy một phần món đồ (phải lấy cả món hoặc không lấy - 0/1 Knapsack). Làm sao để chọn các món đồ sao cho tổng giá trị là lớn nhất mà không làm rách túi? Quy hoạch động sẽ giúp bạn giải quyết bài toán hóc búa này!",
      concept: "Bài toán Cái túi 0/1 (0/1 Knapsack Problem) yêu cầu chọn một tập hợp các đồ vật sao cho tổng trọng lượng không vượt quá giới hạn và tổng giá trị là lớn nhất. Ta sử dụng mảng 2 chiều dp[i][w] để lưu giá trị lớn nhất có thể đạt được khi xét i đồ vật đầu tiên và trọng lượng túi là w.",
      example: "Túi W=5. Đồ vật: (v=6, w=2), (v=10, w=2), (v=12, w=3).\n1. Chỉ xét món 1: dp[1][2..5] = 6.\n2. Xét món 2: dp[2][2..3] = 10, dp[2][4..5] = 16 (lấy cả món 1 và 2).\n3. Xét món 3: dp[3][3..4] = 12, dp[3][5] = 22 (lấy món 2 và 3).\nKết quả: 22.",
      idea: "Với mỗi đồ vật i, ta có hai lựa chọn: \n1. Không lấy: dp[i][w] = dp[i-1][w].\n2. Có lấy (nếu w >= weight[i]): dp[i][w] = max(dp[i-1][w], dp[i-1][w - weight[i]] + value[i]).\nTa có thể tối ưu bộ nhớ xuống mảng 1 chiều bằng cách duyệt ngược trọng lượng túi.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint knapsack(int W, vector<int>& weights, vector<int>& values, int n) {\n    vector<int> dp(W + 1, 0);\n\n    for (int i = 0; i < n; i++) {\n        for (int w = W; w >= weights[i]; w--) {\n            dp[w] = max(dp[w], dp[w - weights[i]] + values[i]);\n        }\n    }\n    return dp[W];\n}\n\nint main() {\n    int n, W;\n    cout << \"Nhap so do vat va trong luong toi da W: \";\n    cin >> n >> W;\n    vector<int> weights(n), values(n);\n    cout << \"Nhap trong luong va gia tri cua tung do vat:\\n\";\n    for (int i = 0; i < n; i++) cin >> weights[i] >> values[i];\n\n    cout << \"Gia tri lon nhat co the lay la: \" << knapsack(W, weights, values, n) << endl;\n    return 0;\n}",
      output: "Nhap so do vat va W: 3 5\nNhap trong luong va gia tri:\n2 6\n2 10\n3 12\nGia tri lon nhat co the lay la: 22",
      explanation: "Thuật toán có độ phức tạp O(N * W). Hướng dẫn khai báo: for (int w = W; w >= weights[i]; w--); Việc duyệt ngược từ W về weights[i] là cực kỳ quan trọng khi dùng mảng 1 chiều để đảm bảo mỗi đồ vật chỉ được chọn tối đa một lần. Nếu duyệt xuôi, bạn sẽ giải bài toán 'Cái túi không giới hạn' (Unbounded Knapsack).",
      simpleExplanation: "Bài toán Cái túi giống như việc bạn đóng vali đi du lịch: bạn muốn mang theo những thứ quý giá nhất nhưng vali thì có hạn, bạn phải cân nhắc kỹ nên bỏ món nào vào để tối ưu không gian.",
      whenToUse: "Dùng khi cần tối ưu hóa giá trị dựa trên một nguồn tài nguyên có hạn (trọng lượng, thời gian, tiền bạc...).",
      commonMistakes: "1. Duyệt xuôi mảng dp khi giải 0/1 Knapsack (dẫn đến việc lấy một món đồ nhiều lần).\n2. Khởi tạo mảng dp sai kích thước hoặc giá trị ban đầu.\n3. Nhầm lẫn giữa trọng lượng và giá trị trong công thức max.",
      quickTips: "Quy hoạch động cho bài toán cái túi là nền tảng cho rất nhiều bài toán tối ưu hóa khác. Hãy luyện tập kỹ kỹ thuật tối ưu bộ nhớ mảng 1 chiều!",
      steps: [
        { line: 7, explanation: "Khởi tạo mảng DP lưu giá trị lớn nhất cho từng mức trọng lượng từ 0 đến W." },
        { line: 10, explanation: "Duyệt ngược để đảm bảo mỗi đồ vật chỉ được xét một lần duy nhất." },
        { line: 11, explanation: "Công thức tối ưu: Chọn giá trị lớn nhất giữa việc lấy hoặc không lấy đồ vật hiện tại." }
      ]
    },
    quizzes: generateQuizzes("algo_38", "Bài toán Cái túi (Knapsack)"),
    practices: generatePractices("algo_38", "Bài toán Cái túi (Knapsack)")
  },
  {
    id: "algo_39",
    title: "Dãy con chung dài nhất (LCS)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn có hai chuỗi DNA và bạn muốn biết chúng giống nhau đến mức nào. Bạn tìm kiếm một chuỗi các ký tự xuất hiện trong cả hai chuỗi theo đúng thứ tự (nhưng không nhất thiết phải liên tiếp). Đó chính là Dãy con chung dài nhất (LCS). Thuật toán này là 'trái tim' của các công cụ so sánh file (như lệnh diff) mà các lập trình viên dùng hàng ngày!",
      concept: "Dãy con chung dài nhất (Longest Common Subsequence) của hai chuỗi là dãy con có độ dài lớn nhất xuất hiện trong cả hai. Ta dùng mảng 2 chiều dp[i][j] để lưu độ dài LCS của chuỗi A[0...i-1] và B[0...j-1].",
      example: "A: 'ABCBDAB', B: 'BDCABA'\nLCS là 'BCBA' (hoặc 'BDAB', 'BCAB') có độ dài là 4.",
      idea: "1. Nếu A[i-1] == B[j-1]: dp[i][j] = dp[i-1][j-1] + 1 (ký tự này thuộc LCS).\n2. Nếu A[i-1] != B[j-1]: dp[i][j] = max(dp[i-1][j], dp[i][j-1]) (bỏ qua một trong hai ký tự).",
      code: "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nint lcs(string s1, string s2) {\n    int m = s1.length();\n    int n = s2.length();\n    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n\n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (s1[i - 1] == s2[j - 1])\n                dp[i][j] = dp[i - 1][j - 1] + 1;\n            else\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);\n        }\n    }\n    return dp[m][n];\n}\n\nint main() {\n    string s1, s2;\n    cout << \"Nhap chuoi thu nhat: \"; cin >> s1;\n    cout << \"Nhap chuoi thu hai: \"; cin >> s2;\n    cout << \"Do dai day con chung dai nhat la: \" << lcs(s1, s2) << endl;\n    return 0;\n}",
      output: "Nhap chuoi 1: ABCBDAB\nNhap chuoi 2: BDCABA\nDo dai day con chung dai nhat la: 4",
      explanation: "Thuật toán có độ phức tạp O(M * N). Hướng dẫn khai báo: vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0)); Việc sử dụng kích thước m+1 và n+1 giúp xử lý trường hợp chuỗi rỗng một cách tự nhiên (dp[0][j] = dp[i][0] = 0). Sau khi tính xong bảng DP, bạn có thể truy vết ngược lại để tìm chính xác các ký tự trong dãy con chung.",
      simpleExplanation: "LCS giống như việc bạn tìm những điểm chung trong lịch trình của hai người bạn: họ có thể làm những việc khác nhau ở giữa, nhưng những sự kiện quan trọng nào họ cùng thực hiện theo đúng thứ tự thời gian?",
      whenToUse: "Dùng trong so sánh văn bản, tin sinh học (so sánh DNA), hệ thống kiểm soát phiên bản (Git diff).",
      commonMistakes: "1. Nhầm lẫn giữa 'dãy con' (subsequence - không cần liên tiếp) và 'chuỗi con' (substring - phải liên tiếp).\n2. Sai chỉ số khi so sánh ký tự (s1[i-1] thay vì s1[i]).\n3. Quên khởi tạo bảng DP bằng 0.",
      quickTips: "Để tiết kiệm bộ nhớ, bạn có thể tối ưu LCS xuống còn 2 hàng (O(N) bộ nhớ) vì mỗi hàng chỉ phụ thuộc vào hàng ngay trước đó!",
      steps: [
        { line: 10, explanation: "Khởi tạo bảng DP 2 chiều với các giá trị ban đầu bằng 0." },
        { line: 15, explanation: "Nếu hai ký tự khớp nhau, tăng độ dài LCS lên 1." },
        { line: 17, explanation: "Nếu không khớp, lấy giá trị lớn nhất từ các kết quả đã tính trước đó." }
      ]
    },
    quizzes: generateQuizzes("algo_39", "Dãy con chung dài nhất (LCS)"),
    practices: generatePractices("algo_39", "Dãy con chung dài nhất (LCS)")
  },
  {
    id: "algo_40",
    title: "Dãy con tăng dài nhất (LIS)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang đứng trước một dãy các tòa nhà có độ cao khác nhau. Bạn muốn chọn ra một số tòa nhà sao cho khi bạn đi từ trái sang phải, tòa nhà sau luôn cao hơn tòa nhà trước, và số lượng tòa nhà bạn chọn là nhiều nhất có thể. Đó chính là bài toán Dãy con tăng dài nhất (LIS). Nó xuất hiện trong rất nhiều bài toán thực tế về sắp xếp và tối ưu hóa!",
      concept: "Dãy con tăng dài nhất (Longest Increasing Subsequence) là dãy con của một mảng sao cho các phần tử trong dãy con được sắp xếp theo thứ tự tăng dần và độ dài của dãy con là lớn nhất.",
      example: "Mảng: [10, 9, 2, 5, 3, 7, 101, 18]\nMột dãy con tăng: [2, 5, 7, 101]. Độ dài: 4. (Đây là LIS).",
      idea: "1. Cách O(N^2): Gọi dp[i] là độ dài LIS kết thúc tại index i. dp[i] = max(dp[j] + 1) với mọi j < i và arr[j] < arr[i].\n2. Cách O(N log N): Sử dụng một mảng phụ 'tails' để lưu phần tử nhỏ nhất có thể kết thúc một dãy con tăng độ dài i. Dùng tìm kiếm nhị phân để cập nhật mảng tails.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint lis(vector<int>& nums) {\n    if (nums.empty()) return 0;\n    vector<int> tails;\n    for (int x : nums) {\n        auto it = lower_bound(tails.begin(), tails.end(), x);\n        if (it == tails.end()) tails.push_back(x);\n        else *it = x;\n    }\n    return tails.size();\n}\n\nint main() {\n    int n;\n    cout << \"Nhap so phan tu: \"; cin >> n;\n    vector<int> nums(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    cout << \"Do dai day con tang dai nhat la: \" << lis(nums) << endl;\n    return 0;\n}",
      output: "Nhap so phan tu: 8\nNhap cac phan tu: 10 9 2 5 3 7 101 18\nDo dai day con tang dai nhat la: 4",
      explanation: "Thuật toán O(N log N) sử dụng `std::lower_bound` cực kỳ hiệu quả. Hướng dẫn khai báo: if (it == tails.end()) tails.push_back(x); Nếu phần tử x lớn hơn tất cả các phần tử trong `tails`, nó có thể kéo dài dãy con tăng dài nhất hiện tại. Ngược lại, ta thay thế phần tử đầu tiên trong `tails` mà >= x bằng x để tạo cơ hội cho các dãy con tăng khác trong tương lai. Đây là một kỹ thuật 'tham lam' kết hợp tìm kiếm nhị phân.",
      simpleExplanation: "LIS giống như việc bạn xây một cầu thang: bạn luôn muốn bậc sau cao hơn bậc trước, và bạn cố gắng chọn các viên gạch sao cho cầu thang của bạn có nhiều bậc nhất.",
      whenToUse: "Dùng trong các bài toán về sắp xếp, lập lịch, hoặc tìm kiếm các xu hướng tăng trưởng trong dữ liệu.",
      commonMistakes: "1. Nhầm lẫn giữa 'dãy con tăng' và 'dãy con tăng liên tiếp'.\n2. Sử dụng thuật toán O(N^2) cho mảng quá lớn (N > 10,000).\n3. Sai sót khi sử dụng `lower_bound` (tìm phần tử >= x) và `upper_bound` (tìm phần tử > x).",
      quickTips: "Nếu bài toán yêu cầu dãy con tăng nghiêm ngặt, hãy dùng `lower_bound`. Nếu cho phép các phần tử bằng nhau (dãy không giảm), hãy dùng `upper_bound`!",
      steps: [
        { line: 10, explanation: "Tìm vị trí thích hợp của phần tử x trong mảng tails bằng tìm kiếm nhị phân." },
        { line: 11, explanation: "Nếu x lớn hơn mọi phần tử trong tails, thêm x vào cuối để tăng độ dài LIS." },
        { line: 12, explanation: "Nếu không, thay thế phần tử tìm được bằng x để tối ưu hóa khả năng mở rộng dãy con." }
      ]
    },
    quizzes: generateQuizzes("algo_40", "Dãy con tăng dài nhất (LIS)"),
    practices: generatePractices("algo_40", "Dãy con tăng dài nhất (LIS)")
  },
  {
    id: "algo_41",
    title: "Bài toán Đổi tiền (Coin Change)",
    category: "ALGORITHM",
    content: {
      story: "Bạn là một nhân viên thu ngân. Một khách hàng cần thối lại số tiền là S. Bạn có các loại tiền xu với mệnh giá khác nhau. Làm thế nào để thối lại số tiền đó bằng ít đồng xu nhất? Đây là bài toán Đổi tiền kinh điển. Nếu bạn dùng thuật toán tham lam, đôi khi bạn sẽ thất bại, nhưng quy hoạch động luôn cho bạn câu trả lời tối ưu nhất!",
      concept: "Bài toán Đổi tiền (Coin Change Problem) tìm số lượng đồng xu ít nhất để có tổng bằng S. Gọi dp[i] là số đồng xu ít nhất để có tổng bằng i. dp[i] = min(dp[i - coins[j]] + 1) với mọi j.",
      example: "Tiền xu: [1, 3, 4]. Cần thối: 6.\n- Tham lam: 4 + 1 + 1 (3 xu).\n- Quy hoạch động: 3 + 3 (2 xu). Kết quả: 2.",
      idea: "Khởi tạo dp[0] = 0, các giá trị khác là vô cực. Với mỗi số tiền i từ 1 đến S, thử dùng từng loại tiền xu. Nếu i >= coin, cập nhật dp[i] = min(dp[i], dp[i - coin] + 1).",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint minCoins(vector<int>& coins, int S) {\n    vector<int> dp(S + 1, S + 1);\n    dp[0] = 0;\n    for (int i = 1; i <= S; i++) {\n        for (int coin : coins) {\n            if (i >= coin) {\n                dp[i] = min(dp[i], dp[i - coin] + 1);\n            }\n        }\n    }\n    return (dp[S] > S) ? -1 : dp[S];\n}\n\nint main() {\n    int n, S;\n    cout << \"Nhap so loai tien xu va so tien S: \"; cin >> n >> S;\n    vector<int> coins(n);\n    cout << \"Nhap cac menh gia: \";\n    for (int i = 0; i < n; i++) cin >> coins[i];\n    int res = minCoins(coins, S);\n    if (res == -1) cout << \"Khong the doi tien!\" << endl;\n    else cout << \"So dong xu it nhat la: \" << res << endl;\n    return 0;\n}",
      output: "Nhap so loai tien xu va S: 3 6\nNhap cac menh gia: 1 3 4\nSo dong xu it nhat la: 2",
      explanation: "Độ phức tạp O(S * N). Hướng dẫn khai báo: vector<int> dp(S + 1, S + 1); Việc khởi tạo dp[i] bằng S+1 (một giá trị lớn hơn bất kỳ kết quả khả thi nào) giúp hàm min() hoạt động đúng. Nếu sau khi tính toán dp[S] vẫn là S+1, nghĩa là không có cách nào đổi được số tiền đó.",
      simpleExplanation: "Đổi tiền giống như việc bạn cố gắng lấp đầy một khoảng trống bằng các khối gạch có kích thước khác nhau sao cho dùng ít khối nhất.",
      whenToUse: "Dùng khi cần tìm số lượng tối thiểu các phần tử để đạt được một tổng cho trước.",
      commonMistakes: "1. Dùng thuật toán tham lam (không phải lúc nào cũng đúng).\n2. Khởi tạo giá trị vô cực không đủ lớn hoặc quá lớn gây tràn số.\n3. Quên trường hợp không thể đổi được tiền.",
      quickTips: "Nếu bài toán yêu cầu tìm số CÁCH đổi tiền thay vì số lượng xu ÍT NHẤT, công thức sẽ là dp[i] += dp[i - coin]!",
      steps: [
        { line: 7, explanation: "Khởi tạo mảng DP với giá trị lớn (S+1) và dp[0] = 0." },
        { line: 10, explanation: "Với mỗi mệnh giá xu, nếu nó nhỏ hơn số tiền hiện tại, thử dùng nó để tối ưu hóa số lượng xu." },
        { line: 15, explanation: "Nếu kết quả vẫn là S+1, nghĩa là không có phương án khả thi." }
      ]
    },
    quizzes: generateQuizzes("algo_41", "Bài toán Đổi tiền (Coin Change)"),
    practices: generatePractices("algo_41", "Bài toán Đổi tiền (Coin Change)")
  },
  {
    id: "algo_42",
    title: "Bài toán Tổng tập con (Subset Sum)",
    category: "ALGORITHM",
    content: {
      story: "Bạn có một tập hợp các con số và một con số mục tiêu S. Bạn tự hỏi: 'Liệu có thể chọn ra một vài con số trong tập hợp này sao cho tổng của chúng đúng bằng S không?'. Đây là một bài toán rất quan trọng trong mật mã học và tối ưu hóa tổ hợp!",
      concept: "Bài toán Tổng tập con (Subset Sum Problem) kiểm tra xem có tồn tại tập con của một tập cho trước có tổng bằng S hay không. Ta dùng mảng dp[j] để lưu trạng thái: có thể tạo ra tổng j hay không.",
      example: "Tập: {3, 34, 4, 12, 5, 2}, S = 9.\nCó tập con {4, 5} tổng bằng 9. Kết quả: TRUE.",
      idea: "Sử dụng quy hoạch động. dp[j] = true nếu có thể tạo ra tổng j. Với mỗi số x trong tập hợp, cập nhật dp[j] = dp[j] || dp[j - x] với mọi j từ S xuống x.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nbool isSubsetSum(vector<int>& set, int sum) {\n    vector<bool> dp(sum + 1, false);\n    dp[0] = true;\n\n    for (int x : set) {\n        for (int j = sum; j >= x; j--) {\n            if (dp[j - x]) dp[j] = true;\n        }\n    }\n    return dp[sum];\n}\n\nint main() {\n    int n, sum;\n    cout << \"Nhap so phan tu va tong muc tieu: \"; cin >> n >> sum;\n    vector<int> set(n);\n    cout << \"Nhap cac phan tu: \";\n    for (int i = 0; i < n; i++) cin >> set[i];\n\n    if (isSubsetSum(set, sum))\n        cout << \"Co ton tai tap con co tong bang \" << sum << endl;\n    else\n        cout << \"Khong ton tai tap con thoa man!\" << endl;\n    return 0;\n}",
      output: "Nhap so phan tu va sum: 6 9\nNhap cac phan tu: 3 34 4 12 5 2\nCo ton tai tap con co tong bang 9",
      explanation: "Độ phức tạp O(N * Sum). Hướng dẫn khai báo: vector<bool> dp(sum + 1, false); dp[0] = true; Tổng bằng 0 luôn có thể tạo ra bằng cách chọn tập rỗng. Việc duyệt ngược từ sum về x đảm bảo mỗi phần tử chỉ được dùng một lần duy nhất (giống bài toán Cái túi 0/1).",
      simpleExplanation: "Bài toán này giống như việc bạn cố gắng chọn các món hàng trong siêu thị sao cho tổng hóa đơn đúng bằng số tiền lẻ bạn đang có trong túi.",
      whenToUse: "Dùng khi cần kiểm tra khả năng đạt được một giá trị mục tiêu từ một tập hợp các lựa chọn không lặp lại.",
      commonMistakes: "1. Duyệt xuôi mảng dp (dẫn đến việc dùng một phần tử nhiều lần).\n2. Quên khởi tạo dp[0] = true.\n3. Không xử lý trường hợp số mục tiêu S = 0.",
      quickTips: "Bài toán này là một trường hợp đặc biệt của bài toán Cái túi (Knapsack). Nếu bạn hiểu kỹ Knapsack, Subset Sum sẽ trở nên rất đơn giản!",
      steps: [
        { line: 7, explanation: "Tổng bằng 0 luôn khả thi (tập con rỗng)." },
        { line: 10, explanation: "Duyệt ngược để mỗi số chỉ được dùng tối đa một lần." },
        { line: 11, explanation: "Nếu tổng (j - x) khả thi, thì tổng j cũng khả thi bằng cách thêm số x vào." }
      ]
    },
    quizzes: generateQuizzes("algo_42", "Bài toán Tổng tập con (Subset Sum)"),
    practices: generatePractices("algo_42", "Bài toán Tổng tập con (Subset Sum)")
  },
  {
    id: "algo_43",
    title: "Khoảng cách Levenshtein (Edit Distance)",
    category: "ALGORITHM",
    content: {
      story: "Bạn đang viết một trình kiểm tra chính tả. Khi người dùng gõ 'kitten', bạn muốn gợi ý 'sitting'. Làm thế nào để máy tính biết hai từ này 'gần' nhau? Khoảng cách chỉnh sửa (Edit Distance - hay Levenshtein Distance) đo lường số bước tối thiểu (chèn, xóa, thay thế) để biến chuỗi này thành chuỗi kia. Đây là nền tảng của các hệ thống tìm kiếm và sửa lỗi văn bản!",
      concept: "Khoảng cách chỉnh sửa giữa hai chuỗi là số lượng thao tác tối thiểu (Insert, Delete, Replace) để biến chuỗi A thành chuỗi B. Ta dùng mảng 2 chiều dp[i][j] để lưu khoảng cách giữa A[0...i-1] và B[0...j-1].",
      example: "A: 'sunday', B: 'saturday'\nKhoảng cách là 3: \n1. Thay 'u' bằng 'a'\n2. Chèn 't'\n3. Chèn 'r'",
      idea: "1. Nếu A[i-1] == B[j-1]: dp[i][j] = dp[i-1][j-1] (không tốn phí).\n2. Nếu khác nhau: dp[i][j] = 1 + min({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]}) (tương ứng xóa, chèn, thay thế).",
      code: "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nint editDistance(string s1, string s2) {\n    int m = s1.length();\n    int n = s2.length();\n    vector<vector<int>> dp(m + 1, vector<int>(n + 1));\n\n    for (int i = 0; i <= m; i++) {\n        for (int j = 0; j <= n; j++) {\n            if (i == 0) dp[i][j] = j;\n            else if (j == 0) dp[i][j] = i;\n            else if (s1[i - 1] == s2[j - 1])\n                dp[i][j] = dp[i - 1][j - 1];\n            else\n                dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});\n        }\n    }\n    return dp[m][n];\n}\n\nint main() {\n    string s1, s2;\n    cout << \"Nhap chuoi 1: \"; cin >> s1;\n    cout << \"Nhap chuoi 2: \"; cin >> s2;\n    cout << \"Khoang cach chinh sua la: \" << editDistance(s1, s2) << endl;\n    return 0;\n}",
      output: "Nhap chuoi 1: sunday\nNhap chuoi 2: saturday\nKhoang cach chinh sua la: 3",
      explanation: "Độ phức tạp O(M * N). Hướng dẫn khai báo: if (i == 0) dp[i][j] = j; Nếu chuỗi 1 rỗng, ta cần j thao tác chèn để có chuỗi 2. Ngược lại, nếu chuỗi 2 rỗng, ta cần i thao tác xóa. Công thức min({a, b, c}) trong C++11 rất tiện lợi để tìm giá trị nhỏ nhất trong 3 lựa chọn thao tác.",
      simpleExplanation: "Edit Distance giống như việc bạn sửa một bản nháp: bạn có thể thêm một chữ, xóa một chữ hoặc sửa một chữ để nó giống hệt bản gốc.",
      whenToUse: "Dùng trong kiểm tra chính tả, gợi ý từ khóa tìm kiếm, so sánh DNA, nhận dạng giọng nói.",
      commonMistakes: "1. Quên khởi tạo hàng 0 và cột 0 (trường hợp chuỗi rỗng).\n2. Nhầm lẫn giữa các thao tác (ví dụ: dp[i-1][j] là xóa hay chèn).\n3. Sai chỉ số chuỗi (s1[i-1] thay vì s1[i]).",
      quickTips: "Bạn có thể gán các 'chi phí' khác nhau cho mỗi thao tác (ví dụ: thay thế đắt hơn chèn) để phù hợp với từng bài toán cụ thể!",
      steps: [
        { line: 13, explanation: "Xử lý trường hợp cơ sở: Nếu một chuỗi rỗng, số bước bằng độ dài chuỗi kia." },
        { line: 15, explanation: "Nếu ký tự khớp, không tốn thêm chi phí chỉnh sửa." },
        { line: 18, explanation: "Nếu không khớp, chọn thao tác rẻ nhất trong 3 loại: Xóa, Chèn, Thay thế." }
      ]
    },
    quizzes: generateQuizzes("algo_43", "Khoảng cách Levenshtein (Edit Distance)"),
    practices: generatePractices("algo_43", "Khoảng cách Levenshtein (Edit Distance)")
  },
  {
    id: "algo_44",
    title: "Duyệt theo chiều sâu (DFS)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang đi trong một mê cung. Chiến thuật của bạn là cứ đi thẳng cho đến khi gặp ngõ cụt, sau đó mới quay lại ngã rẽ gần nhất để thử con đường khác. Đó chính là Duyệt theo chiều sâu (Depth First Search - DFS). Nó là nền tảng để giải quyết các bài toán về đường đi, tính liên thông và chu trình trong đồ thị!",
      concept: "DFS là thuật toán duyệt đồ thị bằng cách đi sâu nhất có thể dọc theo mỗi nhánh trước khi quay lui (backtracking). Ta thường dùng đệ quy hoặc ngăn xếp (stack) để cài đặt.",
      example: "Đồ thị: 0-1, 0-2, 1-2, 2-0, 2-3, 3-3.\nDFS bắt đầu từ 2: 2, 0, 1, 3.",
      idea: "1. Đánh dấu đỉnh hiện tại là đã thăm.\n2. Với mỗi đỉnh kề chưa thăm, gọi đệ quy DFS cho đỉnh đó.",
      code: "#include <iostream>\n#include <vector>\n#include <list>\nusing namespace std;\n\nclass Graph {\n    int V;\n    vector<list<int>> adj;\n    void DFSUtil(int v, vector<bool>& visited);\npublic:\n    Graph(int V) : V(V), adj(V) {}\n    void addEdge(int v, int w) { adj[v].push_back(w); }\n    void DFS(int v);\n};\n\nvoid Graph::DFSUtil(int v, vector<bool>& visited) {\n    visited[v] = true;\n    cout << v << \" \";\n    for (int i : adj[v])\n        if (!visited[i]) DFSUtil(i, visited);\n}\n\nvoid Graph::DFS(int v) {\n    vector<bool> visited(V, false);\n    DFSUtil(v, visited);\n}\n\nint main() {\n    Graph g(4);\n    g.addEdge(0, 1); g.addEdge(0, 2); g.addEdge(1, 2);\n    g.addEdge(2, 0); g.addEdge(2, 3); g.addEdge(3, 3);\n    cout << \"Ket qua duyet DFS (bat dau tu dinh 2): \";\n    g.DFS(2); cout << endl;\n    return 0;\n}",
      output: "Ket qua duyet DFS (bat dau tu dinh 2): 2 0 1 3",
      explanation: "Độ phức tạp O(V + E). Hướng dẫn khai báo: vector<bool> visited(V, false); Việc đánh dấu các đỉnh đã thăm là cực kỳ quan trọng để tránh lặp vô hạn trong đồ thị có chu trình. DFS rất mạnh mẽ trong việc tìm các thành phần liên thông và kiểm tra tính liên thông của đồ thị.",
      simpleExplanation: "DFS giống như việc bạn khám phá một cái hang: bạn cứ đi sâu vào một lối rẽ cho đến khi không đi được nữa thì mới quay lại tìm lối khác.",
      whenToUse: "Dùng để tìm đường đi, kiểm tra tính liên thông, phát hiện chu trình, sắp xếp topo.",
      commonMistakes: "1. Quên đánh dấu đỉnh đã thăm (dẫn đến lặp vô hạn).\n2. Tràn ngăn xếp (stack overflow) khi đồ thị quá sâu.\n3. Không xử lý hết các thành phần liên thông nếu đồ thị không liên thông.",
      quickTips: "DFS có thể được cài đặt bằng Stack nếu bạn muốn tránh đệ quy cho các đồ thị có độ sâu lớn!",
      steps: [
        { line: 17, explanation: "Đánh dấu đỉnh hiện tại đã thăm để không quay lại nữa." },
        { line: 19, explanation: "Duyệt qua danh sách kề của đỉnh hiện tại." },
        { line: 20, explanation: "Nếu đỉnh kề chưa được thăm, tiếp tục đi sâu vào đỉnh đó bằng đệ quy." }
      ]
    },
    quizzes: generateQuizzes("algo_44", "Duyệt theo chiều sâu (DFS)"),
    practices: generatePractices("algo_44", "Duyệt theo chiều sâu (DFS)")
  },
  {
    id: "algo_45",
    title: "Duyệt theo chiều rộng (BFS)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn ném một viên đá xuống hồ nước. Các vòng sóng sẽ lan tỏa đều ra xung quanh, từ gần đến xa. Duyệt theo chiều rộng (Breadth First Search - BFS) hoạt động y hệt như vậy: nó thăm tất cả các đỉnh ở khoảng cách 1, sau đó đến khoảng cách 2, và cứ thế lan rộng ra. Đây là thuật toán 'vàng' để tìm đường đi ngắn nhất trong đồ thị không có trọng số!",
      concept: "BFS là thuật toán duyệt đồ thị bắt đầu từ một đỉnh gốc và thăm tất cả các đỉnh lân cận trước khi chuyển sang các đỉnh ở mức tiếp theo. Ta sử dụng hàng đợi (queue) để cài đặt.",
      example: "Đồ thị: 0-1, 0-2, 1-2, 2-0, 2-3, 3-3.\nBFS bắt đầu từ 2: 2, 0, 3, 1.",
      idea: "1. Cho đỉnh gốc vào hàng đợi và đánh dấu đã thăm.\n2. Lặp lại cho đến khi hàng đợi rỗng:\n   - Lấy một đỉnh ra khỏi hàng đợi.\n   - Với mỗi đỉnh kề chưa thăm, đánh dấu đã thăm và cho vào hàng đợi.",
      code: "#include <iostream>\n#include <vector>\n#include <list>\n#include <queue>\nusing namespace std;\n\nclass Graph {\n    int V;\n    vector<list<int>> adj;\npublic:\n    Graph(int V) : V(V), adj(V) {}\n    void addEdge(int v, int w) { adj[v].push_back(w); }\n    void BFS(int s);\n};\n\nvoid Graph::BFS(int s) {\n    vector<bool> visited(V, false);\n    queue<int> q;\n    visited[s] = true;\n    q.push(s);\n\n    while (!q.empty()) {\n        s = q.front();\n        cout << s << \" \";\n        q.pop();\n        for (int i : adj[s]) {\n            if (!visited[i]) {\n                visited[i] = true;\n                q.push(i);\n            }\n        }\n    }\n}\n\nint main() {\n    Graph g(4);\n    g.addEdge(0, 1); g.addEdge(0, 2); g.addEdge(1, 2);\n    g.addEdge(2, 0); g.addEdge(2, 3); g.addEdge(3, 3);\n    cout << \"Ket qua duyet BFS (bat dau tu dinh 2): \";\n    g.BFS(2); cout << endl;\n    return 0;\n}",
      output: "Ket qua duyet BFS (bat dau tu dinh 2): 2 0 3 1",
      explanation: "Độ phức tạp O(V + E). Hướng dẫn khai báo: queue<int> q; Hàng đợi đảm bảo các đỉnh được thăm theo đúng thứ tự khoảng cách từ gốc. BFS luôn tìm thấy đường đi ngắn nhất (tính theo số cạnh) từ gốc đến bất kỳ đỉnh nào khác.",
      simpleExplanation: "BFS giống như việc bạn tìm kiếm một người bạn trong một bữa tiệc: đầu tiên bạn hỏi những người đứng ngay cạnh mình, sau đó mới hỏi những người đứng xa hơn.",
      whenToUse: "Dùng để tìm đường đi ngắn nhất trong đồ thị không trọng số, tìm các thành phần liên thông, thuật toán tìm kiếm theo chiều rộng.",
      commonMistakes: "1. Quên đánh dấu đã thăm khi cho vào hàng đợi (dẫn đến một đỉnh bị cho vào hàng đợi nhiều lần).\n2. Nhầm lẫn giữa Queue (cho BFS) và Stack (cho DFS).\n3. Không xử lý đồ thị không liên thông.",
      quickTips: "BFS là nền tảng cho nhiều thuật toán phức tạp hơn như Dijkstra (tìm đường đi ngắn nhất có trọng số) hoặc thuật toán tìm luồng cực đại!",
      steps: [
        { line: 18, explanation: "Sử dụng hàng đợi để quản lý các đỉnh chờ được thăm." },
        { line: 23, explanation: "Lấy đỉnh ở đầu hàng đợi ra để xử lý." },
        { line: 28, explanation: "Đánh dấu và thêm các đỉnh kề chưa thăm vào hàng đợi để thăm ở các bước sau." }
      ]
    },
    quizzes: generateQuizzes("algo_45", "Dãy con tăng dài nhất (LIS)"),
    practices: generatePractices("algo_45", "Dãy con tăng dài nhất (LIS)")
  },
  {
    id: "algo_46",
    title: "Sắp xếp Topo (Topological Sort)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng bạn đang chuẩn bị một bữa tiệc. Bạn không thể dọn món ăn nếu chưa nấu xong, và bạn không thể nấu nếu chưa đi chợ. Có một thứ tự nhất định cho các công việc. Sắp xếp Topo giúp bạn tìm ra thứ tự thực hiện các công việc sao cho mọi ràng buộc đều được thỏa mãn. Nó chỉ hoạt động trên đồ thị có hướng không có chu trình (DAG)!",
      concept: "Sắp xếp Topo của một đồ thị có hướng không chu trình (DAG) là một thứ tự tuyến tính của các đỉnh sao cho với mọi cạnh có hướng u -> v, đỉnh u luôn xuất hiện trước đỉnh v trong thứ tự đó.",
      example: "Công việc: A (đi chợ), B (nấu ăn), C (dọn bàn). Cạnh: A -> B, B -> C. Thứ tự Topo: A, B, C.",
      idea: "Có hai cách phổ biến:\n1. Dùng DFS: Sau khi thăm hết các đỉnh kề của u, đẩy u vào một ngăn xếp. Kết quả là ngăn xếp được đảo ngược.\n2. Thuật toán Kahn (Dùng BFS): Dựa trên bán bậc vào (in-degree). Luôn chọn các đỉnh có bán bậc vào bằng 0 để đưa vào thứ tự Topo.",
      code: "#include <iostream>\n#include <vector>\n#include <list>\n#include <stack>\nusing namespace std;\n\nclass Graph {\n    int V;\n    vector<list<int>> adj;\n    void topologicalSortUtil(int v, vector<bool>& visited, stack<int>& Stack);\npublic:\n    Graph(int V) : V(V), adj(V) {}\n    void addEdge(int v, int w) { adj[v].push_back(w); }\n    void topologicalSort();\n};\n\nvoid Graph::topologicalSortUtil(int v, vector<bool>& visited, stack<int>& Stack) {\n    visited[v] = true;\n    for (int i : adj[v])\n        if (!visited[i]) topologicalSortUtil(i, visited, Stack);\n    Stack.push(v);\n}\n\nvoid Graph::topologicalSort() {\n    stack<int> Stack;\n    vector<bool> visited(V, false);\n    for (int i = 0; i < V; i++)\n        if (!visited[i]) topologicalSortUtil(i, visited, Stack);\n\n    while (!Stack.empty()) {\n        cout << Stack.top() << \" \";\n        Stack.pop();\n    }\n}\n\nint main() {\n    Graph g(6);\n    g.addEdge(5, 2); g.addEdge(5, 0); g.addEdge(4, 0);\n    g.addEdge(4, 1); g.addEdge(2, 3); g.addEdge(3, 1);\n    cout << \"Thu tu Topo cua do thi la: \";\n    g.topologicalSort(); cout << endl;\n    return 0;\n}",
      output: "Thu tu Topo cua do thi la: 5 4 2 3 1 0",
      explanation: "Độ phức tạp O(V + E). Hướng dẫn khai báo: Stack.push(v); Trong cách dùng DFS, ta chỉ đẩy đỉnh vào ngăn xếp SAU KHI đã thăm hết tất cả các đỉnh phụ thuộc của nó. Điều này đảm bảo khi lấy ra từ ngăn xếp, các đỉnh 'nguồn' sẽ xuất hiện trước các đỉnh 'đích'.",
      simpleExplanation: "Sắp xếp Topo giống như việc bạn lập kế hoạch học tập: bạn phải học môn Tiên quyết trước khi học môn Chuyên ngành.",
      whenToUse: "Dùng để lập lịch công việc, giải quyết các phụ thuộc (dependencies) trong cài đặt phần mềm, hoặc kiểm tra chu trình trong đồ thị.",
      commonMistakes: "1. Áp dụng cho đồ thị có chu trình (Topo Sort không tồn tại nếu có chu trình).\n2. Nhầm lẫn thứ tự đẩy vào ngăn xếp.\n3. Không duyệt hết tất cả các đỉnh nếu đồ thị không liên thông.",
      quickTips: "Nếu thuật toán Kahn không thể duyệt hết tất cả các đỉnh, điều đó có nghĩa là đồ thị của bạn có chu trình!",
      steps: [
        { line: 18, explanation: "Sử dụng DFS để khám phá sâu nhất có thể các phụ thuộc của đỉnh hiện tại." },
        { line: 21, explanation: "Chỉ đẩy đỉnh vào ngăn xếp sau khi tất cả các đỉnh kề (phụ thuộc) đã được xử lý xong." },
        { line: 28, explanation: "Duyệt qua tất cả các đỉnh để đảm bảo không bỏ sót thành phần liên thông nào." }
      ]
    },
    quizzes: generateQuizzes("algo_46", "Sắp xếp Topo (Topological Sort)"),
    practices: generatePractices("algo_46", "Sắp xếp Topo (Topological Sort)")
  },
  {
    id: "algo_47",
    title: "Thuật toán Dijkstra",
    category: "ALGORITHM",
    content: {
      story: "Bạn đang sử dụng Google Maps để tìm đường đi ngắn nhất từ nhà đến trường. Làm thế nào ứng dụng biết được con đường nào là nhanh nhất giữa hàng triệu con đường? Thuật toán Dijkstra chính là 'bản đồ' đó! Nó tìm đường đi ngắn nhất từ một đỉnh gốc đến tất cả các đỉnh khác trong đồ thị có trọng số không âm.",
      concept: "Dijkstra là thuật toán tìm đường đi ngắn nhất từ một đỉnh nguồn đến tất cả các đỉnh khác trong đồ thị có trọng số không âm. Nó sử dụng cơ chế 'tham lam' (greedy) kết hợp với hàng đợi ưu tiên (priority queue).",
      example: "Đồ thị: A-(4)-B, A-(2)-C, C-(1)-B, B-(5)-D, C-(8)-D.\nĐường đi ngắn nhất từ A đến D: A -> C -> B -> D (tổng trọng số: 2+1+5 = 8).",
      idea: "1. Khởi tạo khoảng cách đến gốc là 0, các đỉnh khác là vô cực.\n2. Dùng hàng đợi ưu tiên để luôn chọn đỉnh có khoảng cách nhỏ nhất chưa được xử lý.\n3. Cập nhật khoảng cách cho các đỉnh kề: nếu dist[u] + weight(u, v) < dist[v], cập nhật dist[v].",
      code: "#include <iostream>\n#include <vector>\n#include <queue>\n#include <climits>\nusing namespace std;\n\ntypedef pair<int, int> iPair;\n\nvoid dijkstra(vector<vector<iPair>>& adj, int V, int src) {\n    priority_queue<iPair, vector<iPair>, greater<iPair>> pq;\n    vector<int> dist(V, INT_MAX);\n\n    pq.push(make_pair(0, src));\n    dist[src] = 0;\n\n    while (!pq.empty()) {\n        int u = pq.top().second;\n        pq.pop();\n\n        for (auto x : adj[u]) {\n            int v = x.first;\n            int weight = x.second;\n            if (dist[v] > dist[u] + weight) {\n                dist[v] = dist[u] + weight;\n                pq.push(make_pair(dist[v], v));\n            }\n        }\n    }\n\n    cout << \"Khoang cach tu nguon \" << src << \":\\n\";\n    for (int i = 0; i < V; ++i) cout << i << \" \\t\\t \" << dist[i] << endl;\n}\n\nint main() {\n    int V = 9;\n    vector<vector<iPair>> adj(V);\n    adj[0].push_back({1, 4}); adj[0].push_back({7, 8});\n    adj[1].push_back({0, 4}); adj[1].push_back({2, 8}); adj[1].push_back({7, 11});\n    // ... (them cac canh khac)\n    dijkstra(adj, V, 0);\n    return 0;\n}",
      output: "Khoang cach tu nguon 0:\n0 \t\t 0\n1 \t\t 4\n2 \t\t 12\n...",
      explanation: "Độ phức tạp O(E log V) khi dùng hàng đợi ưu tiên. Hướng dẫn khai báo: priority_queue<iPair, vector<iPair>, greater<iPair>> pq; Việc dùng `greater<iPair>` giúp hàng đợi ưu tiên lấy ra phần tử nhỏ nhất trước. Lưu ý quan trọng: Dijkstra KHÔNG hoạt động với đồ thị có trọng số âm.",
      simpleExplanation: "Dijkstra giống như việc bạn đổ nước vào một mạng lưới ống dẫn: nước sẽ chảy đến các điểm gần nhất trước, sau đó mới đến các điểm xa hơn.",
      whenToUse: "Dùng để tìm đường đi ngắn nhất trong các mạng lưới giao thông, mạng máy tính, hoặc bất kỳ đồ thị có trọng số không âm nào.",
      commonMistakes: "1. Áp dụng cho đồ thị có trọng số âm.\n2. Không dùng hàng đợi ưu tiên (dẫn đến độ phức tạp O(V^2)).\n3. Quên cập nhật khoảng cách trong hàng đợi.",
      quickTips: "Nếu đồ thị không có trọng số, hãy dùng BFS thay vì Dijkstra để đơn giản và nhanh hơn!",
      steps: [
        { line: 10, explanation: "Sử dụng hàng đợi ưu tiên để luôn chọn đỉnh có khoảng cách ngắn nhất hiện tại." },
        { line: 14, explanation: "Khoảng cách từ nguồn đến chính nó luôn là 0." },
        { line: 23, explanation: "Kỹ thuật 'Relaxation': Cập nhật khoảng cách ngắn hơn nếu tìm thấy con đường mới tốt hơn." }
      ]
    },
    quizzes: generateQuizzes("algo_47", "Thuật toán Dijkstra"),
    practices: generatePractices("algo_47", "Thuật toán Dijkstra")
  },
  {
    id: "algo_48",
    title: "Thuật toán Bellman-Ford",
    category: "ALGORITHM",
    content: {
      story: "Dijkstra rất giỏi, nhưng nó sẽ 'bó tay' nếu gặp những con đường có trọng số âm (ví dụ: một con đường mà bạn được trả tiền để đi qua). Bellman-Ford chậm hơn Dijkstra một chút, nhưng nó cực kỳ mạnh mẽ: nó có thể xử lý trọng số âm và thậm chí là phát hiện ra các 'vòng lặp vô tận' (chu trình âm) nơi bạn có thể kiếm tiền mãi mãi!",
      concept: "Bellman-Ford tìm đường đi ngắn nhất từ một đỉnh nguồn đến tất cả các đỉnh khác trong đồ thị có trọng số (có thể âm). Nó cũng giúp phát hiện chu trình âm.",
      example: "Đồ thị có cạnh trọng số -1. Bellman-Ford sẽ tính toán chính xác khoảng cách thay vì bị lừa như Dijkstra.",
      idea: "1. Khởi tạo khoảng cách nguồn là 0, các đỉnh khác là vô cực.\n2. Lặp lại việc cập nhật (relax) tất cả các cạnh V-1 lần.\n3. Lần thứ V, nếu vẫn có thể cập nhật, nghĩa là đồ thị có chu trình âm.",
      code: "#include <iostream>\n#include <vector>\n#include <climits>\nusing namespace std;\n\nstruct Edge { int src, dest, weight; };\n\nvoid bellmanFord(int V, int E, int src, vector<Edge>& edges) {\n    vector<int> dist(V, INT_MAX);\n    dist[src] = 0;\n\n    for (int i = 1; i <= V - 1; i++) {\n        for (int j = 0; j < E; j++) {\n            int u = edges[j].src;\n            int v = edges[j].dest;\n            int weight = edges[j].weight;\n            if (dist[u] != INT_MAX && dist[u] + weight < dist[v])\n                dist[v] = dist[u] + weight;\n        }\n    }\n\n    for (int i = 0; i < E; i++) {\n        int u = edges[i].src;\n        int v = edges[i].dest;\n        int weight = edges[i].weight;\n        if (dist[u] != INT_MAX && dist[u] + weight < dist[v]) {\n            cout << \"Do thi co chu trinh am!\" << endl;\n            return;\n        }\n    }\n\n    cout << \"Khoang cach tu nguon \" << src << \":\\n\";\n    for (int i = 0; i < V; ++i) cout << i << \" \\t\\t \" << dist[i] << endl;\n}\n\nint main() {\n    int V = 5, E = 8;\n    vector<Edge> edges = {{0, 1, -1}, {0, 2, 4}, {1, 2, 3}, {1, 3, 2}, {1, 4, 2}, {3, 2, 5}, {3, 1, 1}, {4, 3, -3}};\n    bellmanFord(V, E, 0, edges);\n    return 0;\n}",
      output: "Khoang cach tu nguon 0:\n0 \t\t 0\n1 \t\t -1\n2 \t\t 2\n...",
      explanation: "Độ phức tạp O(V * E). Hướng dẫn khai báo: for (int i = 1; i <= V - 1; i++); Việc lặp V-1 lần đảm bảo rằng đường đi ngắn nhất (có tối đa V-1 cạnh) sẽ được tìm thấy. Bước kiểm tra cuối cùng là để phát hiện chu trình âm - một tính năng mà Dijkstra không có.",
      simpleExplanation: "Bellman-Ford giống như việc bạn kiên nhẫn thử mọi con đường có thể, lặp đi lặp lại nhiều lần cho đến khi chắc chắn không còn con đường nào ngắn hơn nữa.",
      whenToUse: "Dùng khi đồ thị có trọng số âm hoặc khi cần phát hiện chu trình âm.",
      commonMistakes: "1. Quên kiểm tra chu trình âm.\n2. Không khởi tạo khoảng cách ban đầu là vô cực.\n3. Dùng Dijkstra thay vì Bellman-Ford khi có trọng số âm.",
      quickTips: "Trong thực tế, nếu đồ thị không có trọng số âm, hãy luôn ưu tiên Dijkstra vì nó nhanh hơn nhiều!",
      steps: [
        { line: 12, explanation: "Lặp V-1 lần để đảm bảo cập nhật đủ tất cả các đường đi ngắn nhất khả thi." },
        { line: 17, explanation: "Cập nhật khoảng cách nếu tìm thấy đường đi qua đỉnh u tốt hơn đường đi hiện tại đến v." },
        { line: 22, explanation: "Kiểm tra lần cuối: Nếu vẫn có thể cập nhật, chứng tỏ có chu trình âm làm giảm khoảng cách vô tận." }
      ]
    },
    quizzes: generateQuizzes("algo_48", "Thuật toán Bellman-Ford"),
    practices: generatePractices("algo_48", "Thuật toán Bellman-Ford")
  },
  {
    id: "algo_49",
    title: "Thuật toán Floyd-Warshall",
    category: "ALGORITHM",
    content: {
      story: "Bạn muốn xây dựng một bảng tra cứu khoảng cách giữa TẤT CẢ các cặp thành phố trong một quốc gia. Thay vì chạy Dijkstra nhiều lần cho từng thành phố, Floyd-Warshall cung cấp một cách tiếp cận cực kỳ thanh lịch bằng quy hoạch động để tính toán toàn bộ bảng khoảng cách chỉ trong một lượt duy nhất!",
      concept: "Floyd-Warshall tìm đường đi ngắn nhất giữa tất cả các cặp đỉnh trong đồ thị có trọng số (không có chu trình âm). Nó sử dụng quy hoạch động.",
      example: "Ma trận kề ban đầu được cập nhật dần dần qua từng đỉnh trung gian k.",
      idea: "Với mỗi cặp đỉnh (i, j), ta kiểm tra xem việc đi qua một đỉnh trung gian k có ngắn hơn đường đi trực tiếp hiện tại không: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\n#define INF 99999\n\nvoid floydWarshall(int V, vector<vector<int>>& graph) {\n    vector<vector<int>> dist = graph;\n\n    for (int k = 0; k < V; k++) {\n        for (int i = 0; i < V; i++) {\n            for (int j = 0; j < V; j++) {\n                if (dist[i][k] + dist[k][j] < dist[i][j])\n                    dist[i][j] = dist[i][k] + dist[k][j];\n            }\n        }\n    }\n\n    cout << \"Ma tran khoang cach ngan nhat giua cac cap dinh:\\n\";\n    for (int i = 0; i < V; i++) {\n        for (int j = 0; j < V; j++) {\n            if (dist[i][j] == INF) cout << \"INF \";\n            else cout << dist[i][j] << \"   \";\n        }\n        cout << endl;\n    }\n}\n\nint main() {\n    int V = 4;\n    vector<vector<int>> graph = {\n        {0, 5, INF, 10},\n        {INF, 0, 3, INF},\n        {INF, INF, 0, 1},\n        {INF, INF, INF, 0}\n    };\n    floydWarshall(V, graph);\n    return 0;\n}",
      output: "Ma tran khoang cach ngan nhat:\n0   5   8   9\nINF 0   3   4\n...",
      explanation: "Độ phức tạp O(V^3). Hướng dẫn khai báo: for (int k = 0; k < V; k++); Vòng lặp k (đỉnh trung gian) PHẢI nằm ngoài cùng. Đây là lỗi phổ biến nhất khi cài đặt thuật toán này. Floyd-Warshall rất hiệu quả cho đồ thị dày (nhiều cạnh) và khi số lượng đỉnh V không quá lớn (thường V < 500).",
      simpleExplanation: "Floyd-Warshall giống như việc bạn cập nhật bản đồ: 'Nếu đi từ A đến B qua C mà gần hơn đi trực tiếp, hãy ghi chú lại con đường mới này'.",
      whenToUse: "Dùng khi cần tìm đường đi ngắn nhất giữa tất cả các cặp đỉnh và số lượng đỉnh nhỏ.",
      commonMistakes: "1. Đặt vòng lặp k ở trong cùng thay vì ngoài cùng.\n2. Không xử lý giá trị INF đúng cách (gây tràn số khi cộng).\n3. Dùng cho đồ thị có quá nhiều đỉnh (V > 1000).",
      quickTips: "Thuật toán này cực kỳ ngắn gọn và dễ code, chỉ với 3 vòng lặp for lồng nhau!",
      steps: [
        { line: 10, explanation: "Vòng lặp ngoài cùng xét từng đỉnh k làm đỉnh trung gian tiềm năng." },
        { line: 11, explanation: "Hai vòng lặp trong duyệt qua tất cả các cặp đỉnh (i, j)." },
        { line: 13, explanation: "Cập nhật khoảng cách nếu đi qua k ngắn hơn đường đi hiện tại." }
      ]
    },
    quizzes: generateQuizzes("algo_49", "Thuật toán Floyd-Warshall"),
    practices: generatePractices("algo_49", "Thuật toán Floyd-Warshall")
  },
  {
    id: "algo_50",
    title: "Thuật toán Kruskal",
    category: "ALGORITHM",
    content: {
      story: "Bạn là một kỹ sư viễn thông cần kết nối một nhóm các hòn đảo bằng cáp quang dưới biển. Chi phí đặt cáp giữa mỗi cặp đảo là khác nhau. Làm thế nào để kết nối tất cả các đảo với TỔNG CHI PHÍ THẤP NHẤT? Thuật toán Kruskal sẽ giúp bạn chọn ra những 'cây cầu' rẻ nhất mà không tạo ra vòng lặp dư thừa.",
      concept: "Kruskal là thuật toán tìm Cây khung nhỏ nhất (Minimum Spanning Tree - MST) của một đồ thị vô hướng có trọng số. Nó hoạt động bằng cách sắp xếp tất cả các cạnh theo trọng số tăng dần và thêm chúng vào MST nếu không tạo thành chu trình.",
      example: "Các cạnh: (A,B,4), (A,C,2), (B,C,1). Sắp xếp: (B,C,1), (A,C,2), (A,B,4). MST chọn (B,C,1) và (A,C,2).",
      idea: "1. Sắp xếp tất cả các cạnh theo trọng số tăng dần.\n2. Sử dụng cấu trúc dữ liệu Disjoint Set Union (DSU) để quản lý các thành phần liên thông.\n3. Duyệt qua các cạnh đã sắp xếp: Nếu hai đỉnh của cạnh thuộc hai thành phần khác nhau, thêm cạnh đó vào MST và hợp nhất chúng.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nstruct Edge { int u, v, w; };\n\nbool compareEdges(Edge a, Edge b) { return a.w < b.w; }\n\nstruct DSU {\n    vector<int> parent;\n    DSU(int n) {\n        parent.resize(n + 1);\n        for (int i = 1; i <= n; i++) parent[i] = i;\n    }\n    int find(int i) {\n        if (parent[i] == i) return i;\n        return parent[i] = find(parent[i]);\n    }\n    void unite(int i, int j) {\n        int root_i = find(i), root_j = find(j);\n        if (root_i != root_j) parent[root_i] = root_j;\n    }\n};\n\nvoid kruskal(int V, vector<Edge>& edges) {\n    sort(edges.begin(), edges.end(), compareEdges);\n    DSU dsu(V);\n    int mst_weight = 0;\n    cout << \"Cac canh trong MST:\\n\";\n    for (Edge e : edges) {\n        if (dsu.find(e.u) != dsu.find(e.v)) {\n            dsu.unite(e.u, e.v);\n            mst_weight += e.w;\n            cout << e.u << \" - \" << e.v << \" : \" << e.w << endl;\n        }\n    }\n    cout << \"Tong trong so MST: \" << mst_weight << endl;\n}\n\nint main() {\n    int V = 4;\n    vector<Edge> edges = {{1, 2, 10}, {1, 3, 6}, {1, 4, 5}, {2, 4, 15}, {3, 4, 4}};\n    kruskal(V, edges);\n    return 0;\n}",
      output: "Cac canh trong MST:\n3 - 4 : 4\n1 - 4 : 5\n1 - 2 : 10\nTong trong so MST: 19",
      explanation: "Độ phức tạp O(E log E) hoặc O(E log V) do bước sắp xếp cạnh. Hướng dẫn khai báo: struct DSU; Việc sử dụng DSU với kỹ thuật 'Path Compression' giúp các thao tác tìm kiếm và hợp nhất gần như là hằng số. Kruskal cực kỳ hiệu quả cho đồ thị thưa (ít cạnh).",
      simpleExplanation: "Kruskal giống như việc bạn xây dựng mạng lưới đường bộ: luôn ưu tiên xây những đoạn đường rẻ nhất trước, miễn là nó không tạo thành một vòng tròn quẩn quanh.",
      whenToUse: "Dùng để thiết kế mạng lưới (điện, nước, internet) với chi phí tối thiểu.",
      commonMistakes: "1. Quên sắp xếp các cạnh trước khi xử lý.\n2. Không sử dụng DSU dẫn đến việc kiểm tra chu trình bị chậm.\n3. Không xử lý đúng các đỉnh bắt đầu từ 0 hoặc 1.",
      quickTips: "Nếu đồ thị của bạn rất dày (nhiều cạnh), hãy cân nhắc sử dụng thuật toán Prim thay vì Kruskal!",
      steps: [
        { line: 27, explanation: "Sắp xếp tất cả các cạnh theo thứ tự trọng số tăng dần (tham lam)." },
        { line: 31, explanation: "Kiểm tra xem hai đỉnh của cạnh có thuộc cùng một thành phần liên thông không (tránh tạo chu trình)." },
        { line: 32, explanation: "Hợp nhất hai thành phần liên thông sau khi thêm cạnh vào MST." }
      ]
    },
    quizzes: generateQuizzes("algo_50", "Thuật toán Kruskal"),
    practices: generatePractices("algo_50", "Thuật toán Kruskal")
  },
  {
    id: "algo_51",
    title: "Thuật toán Prim",
    category: "ALGORITHM",
    content: {
      story: "Nếu Kruskal là một người thợ xây thích đi khắp nơi để chọn những đoạn đường rẻ nhất, thì Prim lại là một người thợ xây thích bắt đầu từ một ngôi làng duy nhất và mở rộng mạng lưới ra xung quanh một cách cẩn thận. Prim luôn chọn đoạn đường rẻ nhất kết nối mạng lưới hiện tại với một ngôi làng mới chưa có đường.",
      concept: "Prim là thuật toán tìm Cây khung nhỏ nhất (MST) của một đồ thị vô hướng, liên thông, có trọng số. Nó bắt đầu từ một đỉnh bất kỳ và mở rộng MST bằng cách luôn chọn cạnh có trọng số nhỏ nhất nối một đỉnh trong MST với một đỉnh ngoài MST.",
      example: "Bắt đầu từ A. Các cạnh nối A: (A,B,4), (A,C,2). Chọn (A,C,2). Bây giờ MST có {A,C}. Xét các cạnh nối {A,C} với bên ngoài...",
      idea: "1. Chọn một đỉnh xuất phát tùy ý.\n2. Sử dụng hàng đợi ưu tiên (priority queue) để lưu trữ các cạnh nối MST với các đỉnh bên ngoài.\n3. Luôn lấy ra cạnh có trọng số nhỏ nhất. Nếu đỉnh đích chưa nằm trong MST, thêm cạnh đó vào MST và cập nhật các cạnh mới vào hàng đợi.",
      code: "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\ntypedef pair<int, int> pii;\n\nvoid prim(int V, vector<vector<pii>>& adj) {\n    priority_queue<pii, vector<pii>, greater<pii>> pq;\n    int src = 0;\n    vector<int> key(V, 1e9);\n    vector<int> parent(V, -1);\n    vector<bool> inMST(V, false);\n\n    pq.push({0, src});\n    key[src] = 0;\n\n    while (!pq.empty()) {\n        int u = pq.top().second;\n        pq.pop();\n\n        if (inMST[u]) continue;\n        inMST[u] = true;\n\n        for (auto x : adj[u]) {\n            int v = x.first;\n            int weight = x.second;\n            if (!inMST[v] && key[v] > weight) {\n                key[v] = weight;\n                pq.push({key[v], v});\n                parent[v] = u;\n            }\n        }\n    }\n\n    cout << \"Cac canh trong MST:\\n\";\n    for (int i = 1; i < V; i++) cout << parent[i] << \" - \" << i << endl;\n}\n\nint main() {\n    int V = 5;\n    vector<vector<pii>> adj(V);\n    adj[0].push_back({1, 2}); adj[1].push_back({0, 2});\n    adj[0].push_back({3, 6}); adj[3].push_back({0, 6});\n    // ... (them cac canh khac)\n    prim(V, adj);\n    return 0;\n}",
      output: "Cac canh trong MST:\n0 - 1\n1 - 2\n...",
      explanation: "Độ phức tạp O(E log V) khi dùng hàng đợi ưu tiên. Hướng dẫn khai báo: priority_queue<pii, vector<pii>, greater<pii>> pq; Thuật toán Prim thường nhanh hơn Kruskal đối với đồ thị dày (nhiều cạnh). Nó hoạt động dựa trên nguyên lý 'cắt' (cut property) trong lý thuyết đồ thị.",
      simpleExplanation: "Prim giống như việc bạn trồng một cái cây: bắt đầu từ hạt giống (đỉnh gốc) và luôn mọc thêm những cành ngắn nhất (cạnh rẻ nhất) để mở rộng tán cây.",
      whenToUse: "Dùng để tìm MST trên đồ thị dày hoặc khi bạn muốn xây dựng mạng lưới từ một điểm trung tâm.",
      commonMistakes: "1. Không kiểm tra đỉnh đã nằm trong MST chưa (inMST[u]).\n2. Dùng hàng đợi ưu tiên sai cách (không lấy phần tử nhỏ nhất).\n3. Không khởi tạo mảng key với giá trị đủ lớn.",
      quickTips: "Prim và Dijkstra có cấu trúc code rất giống nhau, điểm khác biệt lớn nhất là cách cập nhật giá trị trong hàng đợi!",
      steps: [
        { line: 9, explanation: "Sử dụng hàng đợi ưu tiên để luôn chọn cạnh có trọng số nhỏ nhất nối với MST." },
        { line: 21, explanation: "Đảm bảo không xử lý lại các đỉnh đã thuộc MST." },
        { line: 27, explanation: "Cập nhật khoảng cách ngắn nhất từ MST đến đỉnh v nếu tìm thấy cạnh tốt hơn." }
      ]
    },
    quizzes: generateQuizzes("algo_51", "Thuật toán Prim"),
    practices: generatePractices("algo_51", "Thuật toán Prim")
  },
  {
    id: "algo_52",
    title: "Thuật toán Tarjan",
    category: "ALGORITHM",
    content: {
      story: "Trong một mạng xã hội, một 'nhóm kín' là nhóm mà mọi người đều có thể gửi tin nhắn đến nhau (trực tiếp hoặc gián tiếp). Làm thế nào để tìm ra tất cả các nhóm như vậy? Thuật toán Tarjan sử dụng DFS để tìm ra các 'Thành phần liên thông mạnh' (SCC) này chỉ trong một lượt duyệt duy nhất!",
      concept: "Thuật toán Tarjan dùng để tìm các thành phần liên thông mạnh (SCC) trong đồ thị có hướng. Một SCC là một tập con các đỉnh mà từ bất kỳ đỉnh nào cũng có đường đi đến mọi đỉnh khác trong tập đó.",
      example: "Đồ thị: A->B, B->C, C->A. Cả {A,B,C} tạo thành một SCC.",
      idea: "Sử dụng DFS và hai chỉ số cho mỗi đỉnh:\n1. `discovery`: Thời điểm đỉnh được thăm.\n2. `low`: Đỉnh có `discovery` nhỏ nhất có thể đi tới từ đỉnh hiện tại.\nNếu `discovery == low`, đỉnh đó là 'gốc' của một SCC.",
      code: "#include <iostream>\n#include <vector>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\nclass Graph {\n    int V;\n    vector<vector<int>> adj;\n    void SCCUtil(int u, vector<int>& disc, vector<int>& low, stack<int>& st, vector<bool>& stackMember);\npublic:\n    Graph(int V) : V(V), adj(V) {}\n    void addEdge(int v, int w) { adj[v].push_back(w); }\n    void SCC();\n};\n\nvoid Graph::SCCUtil(int u, vector<int>& disc, vector<int>& low, stack<int>& st, vector<bool>& stackMember) {\n    static int time = 0;\n    disc[u] = low[u] = ++time;\n    st.push(u);\n    stackMember[u] = true;\n\n    for (int v : adj[u]) {\n        if (disc[v] == -1) {\n            SCCUtil(v, disc, low, st, stackMember);\n            low[u] = min(low[u], low[v]);\n        } else if (stackMember[v]) {\n            low[u] = min(low[u], disc[v]);\n        }\n    }\n\n    if (low[u] == disc[u]) {\n        while (st.top() != u) {\n            cout << st.top() << \" \";\n            stackMember[st.top()] = false;\n            st.pop();\n        }\n        cout << st.top() << \"\\n\";\n        stackMember[st.top()] = false;\n        st.pop();\n    }\n}\n\nvoid Graph::SCC() {\n    vector<int> disc(V, -1), low(V, -1);\n    vector<bool> stackMember(V, false);\n    stack<int> st;\n    for (int i = 0; i < V; i++)\n        if (disc[i] == -1) SCCUtil(i, disc, low, st, stackMember);\n}\n\nint main() {\n    Graph g(5);\n    g.addEdge(1, 0); g.addEdge(0, 2); g.addEdge(2, 1); g.addEdge(0, 3); g.addEdge(3, 4);\n    cout << \"Cac thanh phan lien thong manh:\\n\";\n    g.SCC();\n    return 0;\n}",
      output: "Cac thanh phan lien thong manh:\n4\n3\n1 2 0",
      explanation: "Độ phức tạp O(V + E). Hướng dẫn khai báo: vector<int> disc(V, -1); Thuật toán này rất mạnh mẽ vì nó chỉ cần một lượt DFS duy nhất, khác với thuật toán Kosaraju cần hai lượt. Nó sử dụng một ngăn xếp để lưu trữ các đỉnh đang được xét trong SCC hiện tại.",
      simpleExplanation: "Tarjan giống như việc bạn đi thám hiểm hang động và đánh dấu đường đi: nếu bạn quay lại được một điểm đã đánh dấu, bạn đã tìm thấy một vòng lặp (SCC).",
      whenToUse: "Dùng để phân tích cấu trúc mạng, tìm các nhóm cộng đồng, hoặc giải bài toán 2-SAT.",
      commonMistakes: "1. Không cập nhật giá trị `low` đúng cách.\n2. Quên kiểm tra `stackMember` khi cập nhật `low` từ đỉnh đã thăm.\n3. Không khởi tạo mảng `disc` với -1.",
      quickTips: "Giá trị `low` là chìa khóa: nó đại diện cho 'lối thoát' cao nhất mà một cụm đỉnh có thể vươn tới!",
      steps: [
        { line: 19, explanation: "Khởi tạo thời gian khám phá và giá trị thấp nhất ban đầu cho đỉnh u." },
        { line: 26, explanation: "Cập nhật giá trị low của u dựa trên kết quả DFS của các đỉnh kề v." },
        { line: 33, explanation: "Nếu discovery == low, ta đã tìm thấy đỉnh gốc của một SCC, tiến hành lấy tất cả các đỉnh trong SCC đó ra khỏi ngăn xếp." }
      ]
    },
    quizzes: generateQuizzes("algo_52", "Thuật toán Tarjan"),
    practices: generatePractices("algo_52", "Thuật toán Tarjan")
  },
  {
    id: "algo_53",
    title: "Tìm khớp và cầu (Articulation Points & Bridges)",
    category: "ALGORITHM",
    content: {
      story: "Trong một mạng lưới điện, 'khớp' là những trạm biến áp mà nếu nó hỏng, cả một vùng sẽ bị mất điện. 'Cầu' là những đường dây huyết mạch mà nếu đứt, mạng lưới sẽ bị chia cắt. Làm thế nào để xác định những điểm yếu chí tử này trong hệ thống?",
      concept: "Khớp (Articulation Point) là đỉnh mà nếu xóa nó đi, số thành phần liên thông của đồ thị sẽ tăng lên. Cầu (Bridge) là cạnh mà nếu xóa nó đi, số thành phần liên thông sẽ tăng lên.",
      example: "Đồ thị: A-B, B-C, C-A, C-D. Đỉnh C là khớp, cạnh C-D là cầu.",
      idea: "Sử dụng DFS tương tự thuật toán Tarjan với hai chỉ số `disc` (thời điểm khám phá) và `low` (giá trị thấp nhất có thể đạt tới).\n- Cạnh (u, v) là cầu nếu `low[v] > disc[u]`.\n- Đỉnh u là khớp nếu: (1) u là gốc DFS và có > 1 con, hoặc (2) u không là gốc và có con v sao cho `low[v] >= disc[u]`.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid findBridges(int u, int p, int& timer, vector<int>& disc, vector<int>& low, vector<vector<int>>& adj) {\n    disc[u] = low[u] = ++timer;\n    for (int v : adj[u]) {\n        if (v == p) continue;\n        if (disc[v]) {\n            low[u] = min(low[u], disc[v]);\n        } else {\n            findBridges(v, u, timer, disc, low, adj);\n            low[u] = min(low[u], low[v]);\n            if (low[v] > disc[u])\n                cout << \"Cau: \" << u << \" - \" << v << endl;\n        }\n    }\n}\n\nint main() {\n    int V = 5, E = 5;\n    vector<vector<int>> adj(V);\n    adj[1].push_back(0); adj[0].push_back(1);\n    adj[0].push_back(2); adj[2].push_back(0);\n    adj[2].push_back(1); adj[1].push_back(2);\n    adj[0].push_back(3); adj[3].push_back(0);\n    adj[3].push_back(4); adj[4].push_back(3);\n\n    vector<int> disc(V, 0), low(V, 0);\n    int timer = 0;\n    findBridges(0, -1, timer, disc, low, adj);\n    return 0;\n}",
      output: "Cau: 3 - 4\nCau: 0 - 3",
      explanation: "Độ phức tạp O(V + E). Hướng dẫn khai báo: if (low[v] > disc[u]); Điều kiện này có nghĩa là từ v không có bất kỳ con đường nào khác (kể cả đường vòng) để quay lại u hoặc các tổ tiên của u. Do đó, (u, v) là con đường duy nhất kết nối hai phần của đồ thị.",
      simpleExplanation: "Khớp và cầu là những 'nút thắt' quan trọng: nếu chúng biến mất, đồ thị sẽ bị vỡ vụn thành nhiều mảnh nhỏ.",
      whenToUse: "Dùng để đánh giá độ tin cậy của mạng lưới giao thông, viễn thông, hoặc thiết kế hệ thống chịu lỗi.",
      commonMistakes: "1. Quên xử lý trường hợp đỉnh gốc DFS khi tìm khớp.\n2. Nhầm lẫn giữa điều kiện tìm khớp (`>=`) và tìm cầu (`>`).\n3. Không bỏ qua cạnh quay lại đỉnh cha (`v == p`).",
      quickTips: "Một cạnh là cầu thì hai đầu mút của nó thường (nhưng không luôn luôn) là các khớp!",
      steps: [
        { line: 7, explanation: "Ghi lại thời gian khám phá và giá trị low ban đầu." },
        { line: 15, explanation: "Điều kiện then chốt để xác định một cạnh là cầu: không có đường quay lại." },
        { line: 14, explanation: "Cập nhật giá trị low của đỉnh cha sau khi con đã được duyệt xong." }
      ]
    },
    quizzes: generateQuizzes("algo_53", "Tìm khớp và cầu (Articulation Points & Bridges)"),
    practices: generatePractices("algo_53", "Tìm khớp và cầu (Articulation Points & Bridges)")
  },
  {
    id: "algo_54",
    title: "Cấu trúc dữ liệu Trie",
    category: "ALGORITHM",
    content: {
      story: "Bạn đang gõ tin nhắn và điện thoại tự động gợi ý từ tiếp theo. Làm thế nào nó có thể tìm kiếm nhanh chóng giữa hàng trăm nghìn từ chỉ trong tích tắc? Cấu trúc dữ liệu Trie (hay cây tiền tố) chính là bí mật đằng sau các tính năng autocomplete và kiểm tra chính tả!",
      concept: "Trie là một cấu trúc dữ liệu dạng cây dùng để lưu trữ một tập hợp các chuỗi. Mỗi nút trong cây đại diện cho một ký tự, và các từ có chung tiền tố sẽ chia sẻ chung các nút gốc.",
      example: "Lưu các từ: 'cat', 'car', 'dog'. 'cat' và 'car' sẽ chung nút 'c' và 'a'.",
      idea: "Mỗi nút chứa một mảng các con trỏ tới các nút con (thường là 26 cho bảng chữ cái tiếng Anh) và một biến đánh dấu kết thúc từ. Việc tìm kiếm một từ chỉ tốn thời gian bằng độ dài của chính từ đó.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct TrieNode {\n    TrieNode* children[26];\n    bool isEndOfWord;\n    TrieNode() {\n        isEndOfWord = false;\n        for (int i = 0; i < 26; i++) children[i] = nullptr;\n    }\n};\n\nvoid insert(TrieNode* root, string key) {\n    TrieNode* curr = root;\n    for (char c : key) {\n        int index = c - 'a';\n        if (!curr->children[index]) curr->children[index] = new TrieNode();\n        curr = curr->children[index];\n    }\n    curr->isEndOfWord = true;\n}\n\nbool search(TrieNode* root, string key) {\n    TrieNode* curr = root;\n    for (char c : key) {\n        int index = c - 'a';\n        if (!curr->children[index]) return false;\n        curr = curr->children[index];\n    }\n    return curr && curr->isEndOfWord;\n}\n\nint main() {\n    TrieNode* root = new TrieNode();\n    insert(root, \"hello\");\n    insert(root, \"world\");\n    cout << \"Tim 'hello': \" << (search(root, \"hello\") ? \"Co\" : \"Khong\") << endl;\n    cout << \"Tim 'hell': \" << (search(root, \"hell\") ? \"Co\" : \"Khong\") << endl;\n    return 0;\n}",
      output: "Tim 'hello': Co\nTim 'hell': Khong",
      explanation: "Độ phức tạp O(L) cho cả chèn và tìm kiếm (L là độ dài từ). Hướng dẫn khai báo: TrieNode* children[26]; Trie cực kỳ mạnh mẽ cho các bài toán liên quan đến tiền tố chuỗi. Tuy nhiên, nó có thể tốn khá nhiều bộ nhớ nếu bảng chữ cái lớn hoặc số lượng từ quá nhiều.",
      simpleExplanation: "Trie giống như một cuốn từ điển được tổ chức theo từng chữ cái: bạn lật trang 'c', sau đó đến 'a', rồi đến 't' để tìm từ 'cat'.",
      whenToUse: "Dùng cho tính năng gợi ý từ (autocomplete), kiểm tra chính tả, hoặc tìm kiếm tiền tố dài nhất.",
      commonMistakes: "1. Không khởi tạo các nút con là nullptr.\n2. Quên đánh dấu `isEndOfWord` khi chèn từ.\n3. Gây rò rỉ bộ nhớ (memory leak) do không giải phóng các nút sau khi dùng.",
      quickTips: "Để tiết kiệm bộ nhớ, bạn có thể sử dụng `std::map<char, TrieNode*>` thay vì mảng cố định 26 phần tử!",
      steps: [
        { line: 6, explanation: "Mỗi nút lưu trữ các liên kết đến các ký tự tiếp theo khả thi." },
        { line: 14, explanation: "Duyệt qua từng ký tự của từ, tạo nút mới nếu chưa tồn tại." },
        { line: 21, explanation: "Đánh dấu điểm kết thúc của một từ hoàn chỉnh." }
      ]
    },
    quizzes: generateQuizzes("algo_54", "Cấu trúc dữ liệu Trie"),
    practices: generatePractices("algo_54", "Cấu trúc dữ liệu Trie")
  },
  {
    id: "algo_55",
    title: "Disjoint Set Union (DSU)",
    category: "ALGORITHM",
    content: {
      story: "Bạn đang quản lý một mạng lưới các máy tính. Ban đầu, mỗi máy tính là một hòn đảo riêng biệt. Khi bạn nối dây giữa hai máy tính, chúng thuộc về cùng một mạng. Làm thế nào để kiểm tra cực nhanh xem hai máy tính bất kỳ có đang thông với nhau hay không? DSU (hay Union-Find) chính là 'ông trùm' trong việc quản lý các tập hợp rời rạc này!",
      concept: "DSU là cấu trúc dữ liệu quản lý một tập hợp các phần tử được chia thành nhiều tập hợp không giao nhau. Nó hỗ trợ hai thao tác chính: Find (tìm đại diện của tập hợp chứa phần tử) và Union (gộp hai tập hợp lại với nhau).",
      example: "Tập 1: {1, 2}, Tập 2: {3, 4}. Union(2, 3) -> {1, 2, 3, 4}.",
      idea: "Sử dụng một mảng `parent` để lưu trữ cha của mỗi phần tử. Hai kỹ thuật tối ưu quan trọng:\n1. Path Compression: Làm cho cây phẳng hơn bằng cách nối trực tiếp các nút tới gốc trong quá trình Find.\n2. Union by Rank/Size: Luôn nối cây thấp hơn vào gốc của cây cao hơn để giữ cho cây cân bằng.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct DSU {\n    vector<int> parent, rank;\n    DSU(int n) {\n        parent.resize(n + 1);\n        rank.resize(n + 1, 0);\n        for (int i = 0; i <= n; i++) parent[i] = i;\n    }\n\n    int find(int i) {\n        if (parent[i] == i) return i;\n        return parent[i] = find(parent[i]); // Path Compression\n    }\n\n    void unite(int i, int j) {\n        int root_i = find(i);\n        int root_j = find(j);\n        if (root_i != root_j) {\n            if (rank[root_i] < rank[root_j]) parent[root_i] = root_j;\n            else if (rank[root_i] > rank[root_j]) parent[root_j] = root_i;\n            else {\n                parent[root_i] = root_j;\n                rank[root_j]++;\n            }\n        }\n    }\n};\n\nint main() {\n    DSU dsu(5);\n    dsu.unite(1, 2);\n    dsu.unite(3, 4);\n    cout << \"1 va 2 cung tap hop? \" << (dsu.find(1) == dsu.find(2) ? \"Co\" : \"Khong\") << endl;\n    cout << \"1 va 3 cung tap hop? \" << (dsu.find(1) == dsu.find(3) ? \"Co\" : \"Khong\") << endl;\n    dsu.unite(2, 3);\n    cout << \"Sau khi hop nhat 2 va 3, 1 va 3 cung tap hop? \" << (dsu.find(1) == dsu.find(3) ? \"Co\" : \"Khong\") << endl;\n    return 0;\n}",
      output: "1 va 2 cung tap hop? Co\n1 va 3 cung tap hop? Khong\nSau khi hop nhat 2 va 3, 1 va 3 cung tap hop? Co",
      explanation: "Độ phức tạp gần như là hằng số O(alpha(N)), trong đó alpha là hàm nghịch đảo Ackermann (cực kỳ chậm, thực tế coi như <= 4). Hướng dẫn khai báo: parent[i] = find(parent[i]); Đây là dòng code 'thần thánh' thực hiện nén đường đi, giúp các lần tìm kiếm sau trở nên cực nhanh.",
      simpleExplanation: "DSU giống như việc quản lý các gia tộc: mỗi người biết cha mình là ai, và người đứng đầu gia tộc là đại diện cao nhất. Khi hai gia tộc kết hôn (Union), một tộc trưởng sẽ phục tùng tộc trưởng kia.",
      whenToUse: "Dùng trong thuật toán Kruskal, tìm chu trình trong đồ thị vô hướng, hoặc quản lý các thành phần liên thông động.",
      commonMistakes: "1. Quên thực hiện Path Compression (dẫn đến cây bị dài, O(N)).\n2. Không sử dụng Union by Rank (dẫn đến cây mất cân bằng).\n3. Nhầm lẫn giữa chỉ số phần tử và giá trị lưu trong mảng parent.",
      quickTips: "DSU là một trong những cấu trúc dữ liệu hiệu quả nhất trong lập trình thi đấu vì sự đơn giản và tốc độ kinh ngạc của nó!",
      steps: [
        { line: 15, explanation: "Kỹ thuật nén đường đi: cập nhật cha của nút hiện tại trực tiếp thành gốc của cây." },
        { line: 22, explanation: "Kỹ thuật hợp nhất theo hạng: luôn nối cây thấp vào cây cao để giữ độ sâu của cây tối thiểu." },
        { line: 32, explanation: "Khởi tạo mỗi phần tử là cha của chính nó (mỗi phần tử là một tập hợp riêng biệt)." }
      ]
    },
    quizzes: generateQuizzes("algo_55", "Disjoint Set Union (DSU)"),
    practices: generatePractices("algo_55", "Disjoint Set Union (DSU)")
  },
  {
    id: "algo_56",
    title: "Fenwick Tree (BIT)",
    category: "ALGORITHM",
    content: {
      story: "Bạn có một mảng số và cần thực hiện hai thao tác liên tục: 1. Thay đổi giá trị một phần tử. 2. Tính tổng các số từ vị trí L đến R. Nếu dùng mảng thường, tính tổng tốn O(N). Nếu dùng mảng cộng dồn, cập nhật tốn O(N). Fenwick Tree (hay Binary Indexed Tree) xuất hiện như một 'vị cứu tinh' giúp cả hai thao tác đều chỉ tốn O(log N)!",
      concept: "Fenwick Tree là một cấu trúc dữ liệu cho phép cập nhật giá trị phần tử và truy vấn tổng tiền tố một cách hiệu quả. Nó sử dụng tính chất của các bit nhị phân để quản lý các đoạn tổng.",
      example: "Mảng: [1, 3, 5]. BIT sẽ lưu trữ các giá trị sao cho việc tính tổng 1..3 chỉ tốn vài phép toán bit.",
      idea: "Mỗi nút tại chỉ số `i` trong BIT lưu trữ tổng của một đoạn có độ dài bằng lũy thừa của 2 lớn nhất chia hết cho `i` (ký hiệu là `i & -i`).\n- Để truy vấn tổng: lùi dần chỉ số bằng cách trừ đi `i & -i`.\n- Để cập nhật: tiến dần chỉ số bằng cách cộng thêm `i & -i`.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct FenwickTree {\n    int n;\n    vector<int> tree;\n    FenwickTree(int n) : n(n), tree(n + 1, 0) {}\n\n    void update(int i, int delta) {\n        for (; i <= n; i += i & -i) tree[i] += delta;\n    }\n\n    int query(int i) {\n        int sum = 0;\n        for (; i > 0; i -= i & -i) sum += tree[i];\n        return sum;\n    }\n\n    int queryRange(int l, int r) {\n        return query(r) - query(l - 1);\n    }\n};\n\nint main() {\n    vector<int> arr = {1, 7, 3, 0, 5, 8, 3, 2, 6, 2};\n    FenwickTree ft(arr.size());\n    for (int i = 0; i < arr.size(); i++) ft.update(i + 1, arr[i]);\n\n    cout << \"Tong doan [1, 5]: \" << ft.queryRange(1, 5) << endl;\n    ft.update(3, 10); // Thay doi arr[2] tu 3 thanh 13\n    cout << \"Sau khi cap nhat, tong doan [1, 5]: \" << ft.queryRange(1, 5) << endl;\n    return 0;\n}",
      output: "Tong doan [1, 5]: 16\nSau khi cap nhat, tong doan [1, 5]: 26",
      explanation: "Độ phức tạp O(log N) cho cả cập nhật và truy vấn. Hướng dẫn khai báo: i += i & -i; Phép toán `i & -i` lấy ra bit 1 cuối cùng của số `i`. Đây là 'linh hồn' của Fenwick Tree. So với Segment Tree, Fenwick Tree dễ cài đặt hơn nhiều và tốn ít bộ nhớ hơn, nhưng nó chỉ hỗ trợ các phép toán có tính chất nghịch đảo (như tổng, tích, XOR).",
      simpleExplanation: "Fenwick Tree giống như việc bạn chia mảng thành các khối có kích thước 1, 2, 4, 8... để khi cần tính tổng, bạn chỉ cần cộng một vài khối lớn thay vì cộng từng phần tử nhỏ.",
      whenToUse: "Dùng cho các bài toán tính tổng đoạn, đếm số cặp nghịch thế, hoặc các truy vấn trên mảng thay đổi liên tục.",
      commonMistakes: "1. Sử dụng chỉ số bắt đầu từ 0 (BIT bắt buộc dùng chỉ số từ 1).\n2. Nhầm lẫn giữa cộng `i & -i` (cập nhật) và trừ `i & -i` (truy vấn).\n3. Không khởi tạo kích thước mảng tree là n + 1.",
      quickTips: "Nếu bạn chỉ cần tính tổng và cập nhật điểm, Fenwick Tree luôn là lựa chọn số 1 vì sự gọn nhẹ của nó!",
      steps: [
        { line: 11, explanation: "Cập nhật tất cả các nút quản lý đoạn chứa chỉ số i bằng cách tiến dần theo bit." },
        { line: 16, explanation: "Tính tổng tiền tố bằng cách lùi dần qua các đoạn tổng đã được lưu trữ." },
        { line: 20, explanation: "Tính tổng đoạn [l, r] bằng hiệu của hai tổng tiền tố: S(r) - S(l-1)." }
      ]
    },
    quizzes: generateQuizzes("algo_56", "Fenwick Tree (BIT)"),
    practices: generatePractices("algo_56", "Fenwick Tree (BIT)")
  },
  {
    id: "algo_57",
    title: "Segment Tree",
    category: "ALGORITHM",
    content: {
      story: "Bạn đang quản lý một dãy các rạp chiếu phim và cần biết số lượng ghế trống ít nhất trong bất kỳ đoạn rạp nào (ví dụ từ rạp 5 đến rạp 100). Khác với Fenwick Tree chỉ mạnh về tổng, Segment Tree là một 'siêu cấu trúc' có thể xử lý hầu như mọi loại truy vấn đoạn (Min, Max, Sum, GCD...) một cách cực kỳ linh hoạt!",
      concept: "Segment Tree là một cây nhị phân dùng để lưu trữ thông tin về các đoạn của một mảng. Mỗi nút lá đại diện cho một phần tử đơn lẻ, và các nút cha đại diện cho sự kết hợp (tổng, min, max...) của các nút con.",
      example: "Mảng [1, 3, 5, 7]. Nút gốc quản lý đoạn [0, 3], con trái quản lý [0, 1], con phải quản lý [2, 3].",
      idea: "Xây dựng cây tốn O(N). Truy vấn đoạn và cập nhật phần tử đều tốn O(log N). Kỹ thuật 'Lazy Propagation' còn cho phép cập nhật cả một đoạn phần tử chỉ trong O(log N).",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nstruct SegmentTree {\n    int n;\n    vector<int> tree;\n    SegmentTree(int n) : n(n), tree(4 * n, 0) {}\n\n    void build(const vector<int>& arr, int node, int start, int end) {\n        if (start == end) {\n            tree[node] = arr[start];\n            return;\n        }\n        int mid = (start + end) / 2;\n        build(arr, 2 * node, start, mid);\n        build(arr, 2 * node + 1, mid + 1, end);\n        tree[node] = min(tree[2 * node], tree[2 * node + 1]);\n    }\n\n    void update(int node, int start, int end, int idx, int val) {\n        if (start == end) {\n            tree[node] = val;\n            return;\n        }\n        int mid = (start + end) / 2;\n        if (idx <= mid) update(2 * node, start, mid, idx, val);\n        else update(2 * node + 1, mid + 1, end, idx, val);\n        tree[node] = min(tree[2 * node], tree[2 * node + 1]);\n    }\n\n    int query(int node, int start, int end, int l, int r) {\n        if (r < start || end < l) return 1e9;\n        if (l <= start && end <= r) return tree[node];\n        int mid = (start + end) / 2;\n        return min(query(2 * node, start, mid, l, r), query(2 * node + 1, mid + 1, end, l, r));\n    }\n};\n\nint main() {\n    vector<int> arr = {1, 3, 2, 7, 9, 11};\n    int n = arr.size();\n    SegmentTree st(n);\n    st.build(arr, 1, 0, n - 1);\n\n    cout << \"Min trong doan [1, 4]: \" << st.query(1, 0, n - 1, 1, 4) << endl;\n    st.update(1, 0, n - 1, 2, 10); // Thay doi arr[2] tu 2 thanh 10\n    cout << \"Sau khi cap nhat, min trong doan [1, 4]: \" << st.query(1, 0, n - 1, 1, 4) << endl;\n    return 0;\n}",
      output: "Min trong doan [1, 4]: 2\nSau khi cap nhat, min trong doan [1, 4]: 3",
      explanation: "Độ phức tạp O(log N) cho truy vấn và cập nhật. Hướng dẫn khai báo: vector<int> tree(4 * n); Kích thước 4N đảm bảo cây luôn đủ chỗ chứa các nút trung gian. Segment Tree mạnh hơn Fenwick Tree vì nó không yêu cầu phép toán phải có tính chất nghịch đảo (ví dụ phép lấy Max không có nghịch đảo, nhưng Segment Tree vẫn làm được).",
      simpleExplanation: "Segment Tree giống như một sơ đồ quản lý: nhân viên (lá) giữ dữ liệu gốc, quản lý cấp trung giữ dữ liệu tổng hợp của nhóm, và giám đốc (gốc) giữ dữ liệu tổng hợp của cả công ty.",
      whenToUse: "Dùng cho các bài toán truy vấn đoạn phức tạp, đặc biệt là khi cần cập nhật cả một đoạn giá trị (Lazy Propagation).",
      commonMistakes: "1. Khai báo mảng tree quá nhỏ (phải là 4N).\n2. Nhầm lẫn giữa chỉ số mảng gốc và chỉ số nút trên cây.\n3. Không xử lý đúng các trường hợp đoạn truy vấn nằm ngoài phạm vi quản lý của nút.",
      quickTips: "Nếu bài toán chỉ yêu cầu tính tổng và cập nhật điểm, hãy dùng Fenwick Tree để code ngắn hơn. Nếu yêu cầu tìm Min/Max hoặc cập nhật đoạn, Segment Tree là bắt buộc!",
      steps: [
        { line: 11, explanation: "Xây dựng cây từ dưới lên: giá trị nút cha được tính từ hai nút con." },
        { line: 22, explanation: "Cập nhật một phần tử: tìm đến nút lá tương ứng và cập nhật ngược lên các nút cha." },
        { line: 32, explanation: "Truy vấn đoạn: kết hợp kết quả từ các nút quản lý các đoạn con nằm trong phạm vi truy vấn." }
      ]
    },
    quizzes: generateQuizzes("algo_57", "Segment Tree"),
    practices: generatePractices("algo_57", "Segment Tree")
  },
  {
    id: "algo_58",
    title: "Sparse Table",
    category: "ALGORITHM",
    content: {
      story: "Bạn có một mảng số khổng lồ và KHÔNG BAO GIỜ thay đổi. Bạn cần thực hiện hàng triệu truy vấn tìm số nhỏ nhất trong đoạn [L, R]. Ngay cả O(log N) của Segment Tree cũng có thể là quá chậm. Sparse Table xuất hiện với khả năng trả lời truy vấn chỉ trong O(1) - thời gian hằng số cực nhanh!",
      concept: "Sparse Table là cấu trúc dữ liệu dùng cho các truy vấn trên đoạn (Range Queries) của một mảng tĩnh. Nó dựa trên ý tưởng rằng bất kỳ số nguyên nào cũng có thể biểu diễn dưới dạng tổng các lũy thừa của 2.",
      example: "Mảng [1, 3, 2, 7, 9, 11]. Bảng thưa sẽ lưu trữ Min của các đoạn có độ dài 1, 2, 4, 8...",
      idea: "Tiền xử lý tốn O(N log N) để tính toán bảng `st[i][j]` (giá trị Min của đoạn bắt đầu từ `i` có độ dài `2^j`).\nTruy vấn đoạn [L, R] tốn O(1) bằng cách chọn hai đoạn có độ dài lũy thừa của 2 lớn nhất phủ kín [L, R] và lấy Min của chúng.",
      code: "#include <iostream>\n#include <vector>\n#include <cmath>\n#include <algorithm>\nusing namespace std;\n\nconst int MAXN = 100005;\nconst int K = 20;\nint st[MAXN][K];\nint logs[MAXN];\n\nvoid build(const vector<int>& arr) {\n    int n = arr.size();\n    logs[1] = 0;\n    for (int i = 2; i <= n; i++) logs[i] = logs[i/2] + 1;\n\n    for (int i = 0; i < n; i++) st[i][0] = arr[i];\n\n    for (int j = 1; j < K; j++) {\n        for (int i = 0; i + (1 << j) <= n; i++) {\n            st[i][j] = min(st[i][j-1], st[i + (1 << (j-1))][j-1]);\n        }\n    }\n}\n\nint query(int L, int R) {\n    int j = logs[R - L + 1];\n    return min(st[L][j], st[R - (1 << j) + 1][j]);\n}\n\nint main() {\n    vector<int> arr = {7, 2, 3, 0, 5, 10, 3, 12, 18};\n    build(arr);\n    cout << \"Min trong doan [0, 4]: \" << query(0, 4) << endl;\n    cout << \"Min trong doan [4, 7]: \" << query(4, 7) << endl;\n    return 0;\n}",
      output: "Min trong doan [0, 4]: 0\nMin trong doan [4, 7]: 3",
      explanation: "Độ phức tạp: Tiền xử lý O(N log N), Truy vấn O(1). Hướng dẫn khai báo: int st[MAXN][K]; Sparse Table chỉ hoạt động hiệu quả với các phép toán 'idempotent' (phép toán mà f(x, x) = x), chẳng hạn như Min, Max, GCD. Nó KHÔNG hỗ trợ cập nhật mảng sau khi đã xây dựng bảng.",
      simpleExplanation: "Sparse Table giống như việc bạn chuẩn bị sẵn các câu trả lời cho các đoạn có độ dài 1, 2, 4, 8... Khi ai đó hỏi về một đoạn bất kỳ, bạn chỉ cần kết hợp hai câu trả lời đã có sẵn để đưa ra kết quả ngay lập tức.",
      whenToUse: "Dùng cho bài toán RMQ (Range Minimum Query) trên mảng tĩnh với số lượng truy vấn cực lớn.",
      commonMistakes: "1. Cố gắng sử dụng Sparse Table cho mảng có cập nhật.\n2. Tính toán sai giá trị logarit (nên tiền xử lý mảng logs để nhanh hơn).\n3. Nhầm lẫn chỉ số trong vòng lặp xây dựng bảng.",
      quickTips: "Nếu mảng của bạn không thay đổi, Sparse Table luôn nhanh hơn Segment Tree và Fenwick Tree trong việc truy vấn!",
      steps: [
        { line: 14, explanation: "Tiền xử lý mảng logs để tính nhanh giá trị log2 trong thời gian O(1)." },
        { line: 21, explanation: "Xây dựng bảng dựa trên quy hoạch động: đoạn độ dài 2^j được kết hợp từ hai đoạn độ dài 2^(j-1)." },
        { line: 27, explanation: "Truy vấn O(1): kết hợp hai đoạn chồng lấn nhau để phủ kín toàn bộ phạm vi [L, R]." }
      ]
    },
    quizzes: generateQuizzes("algo_58", "Sparse Table"),
    practices: generatePractices("algo_58", "Sparse Table")
  },
  {
    id: "algo_59",
    title: "Quay lui (Backtracking) - N Queens",
    category: "ALGORITHM",
    content: {
      story: "Bạn có một bàn cờ vua kích thước N x N và N quân Hậu. Nhiệm vụ của bạn là đặt tất cả các quân Hậu lên bàn cờ sao cho không có hai quân Hậu nào tấn công nhau (không cùng hàng, cột, hoặc đường chéo). Đây là bài toán kinh điển để minh họa sức mạnh của thuật toán Quay lui!",
      concept: "Quay lui (Backtracking) là một kỹ thuật thiết kế thuật toán dựa trên việc thử tất cả các khả năng. Khi một lựa chọn dẫn đến bế tắc, thuật toán sẽ 'quay lui' để thử lựa chọn khác.",
      example: "Với N=4, một lời giải là đặt Hậu tại các vị trí (0,1), (1,3), (2,0), (3,2).",
      idea: "Thử đặt quân Hậu vào từng cột của hàng hiện tại. Nếu vị trí đó an toàn (không bị các quân Hậu đã đặt trước đó tấn công), ta tiến sang hàng tiếp theo. Nếu không tìm được vị trí nào an toàn ở hàng hiện tại, ta quay lại hàng trước đó và di chuyển quân Hậu ở đó sang vị trí tiếp theo.",
      code: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint N;\nvector<vector<int>> board;\n\nbool isSafe(int row, int col) {\n    for (int i = 0; i < row; i++) if (board[i][col]) return false;\n    for (int i = row, j = col; i >= 0 && j >= 0; i--, j--) if (board[i][j]) return false;\n    for (int i = row, j = col; i >= 0 && j < N; i--, j++) if (board[i][j]) return false;\n    return true;\n}\n\nbool solve(int row) {\n    if (row == N) return true;\n    for (int col = 0; col < N; col++) {\n        if (isSafe(row, col)) {\n            board[row][col] = 1;\n            if (solve(row + 1)) return true;\n            board[row][col] = 0; // Quay lui\n        }\n    }\n    return false;\n}\n\nint main() {\n    N = 4;\n    board.assign(N, vector<int>(N, 0));\n    if (solve(0)) {\n        for (int i = 0; i < N; i++) {\n            for (int j = 0; j < N; j++) cout << (board[i][j] ? \"Q \" : \". \");\n            cout << endl;\n        }\n    } else cout << \"Khong co loi giai!\" << endl;\n    return 0;\n}",
      output: ". Q . . \n. . . Q \nQ . . . \n. . Q . ",
      explanation: "Độ phức tạp O(N!). Thuật toán duyệt qua không gian trạng thái một cách thông minh bằng cách loại bỏ sớm các nhánh không khả thi. Dòng code `board[row][col] = 0;` chính là bước quay lui quan trọng nhất, trả lại trạng thái ban đầu để thử các khả năng khác.",
      simpleExplanation: "Giống như việc bạn đi trong một mê cung: bạn cứ đi thẳng cho đến khi gặp ngõ cụt, sau đó bạn quay lại ngã rẽ gần nhất và thử một con đường khác.",
      whenToUse: "Dùng cho các bài toán tìm tất cả (hoặc một) lời giải thỏa mãn các ràng buộc phức tạp, như Sudoku, tìm đường đi trong mê cung, hoặc bài toán xếp túi.",
      commonMistakes: "1. Quên khôi phục trạng thái sau khi quay lui.\n2. Điều kiện dừng của đệ quy không chính xác.\n3. Kiểm tra điều kiện an toàn thiếu các trường hợp (ví dụ thiếu đường chéo).",
      quickTips: "Hãy luôn vẽ cây quyết định ra giấy để hình dung cách thuật toán di chuyển và quay lui!",
      steps: [
        { line: 8, explanation: "Hàm kiểm tra xem vị trí (row, col) có an toàn để đặt quân Hậu hay không." },
        { line: 15, explanation: "Điều kiện dừng: nếu đã đặt được quân Hậu ở tất cả các hàng, ta đã tìm thấy lời giải." },
        { line: 20, explanation: "Nếu việc đặt quân Hậu ở vị trí hiện tại không dẫn đến lời giải, ta xóa nó đi (quay lui) để thử vị trí khác." }
      ]
    },
    quizzes: generateQuizzes("algo_59", "Quay lui (Backtracking) - N Queens"),
    practices: generatePractices("algo_59", "Quay lui (Backtracking) - N Queens")
  },
  {
    id: "algo_60",
    title: "Sinh hoán vị (Permutations)",
    category: "ALGORITHM",
    content: {
      story: "Bạn có 3 người bạn: An, Bình, và Chi. Bạn muốn biết có bao nhiêu cách để xếp họ thành một hàng ngang để chụp ảnh. Các cách xếp khác nhau như (An, Bình, Chi), (Chi, An, Bình)... chính là các hoán vị. Làm thế nào để liệt kê tất cả chúng một cách tự động?",
      concept: "Hoán vị của một tập hợp là một cách sắp xếp có thứ tự các phần tử của tập hợp đó. Nếu tập hợp có N phần tử, sẽ có N! (N giai thừa) hoán vị khác nhau.",
      example: "Tập {1, 2, 3} có các hoán vị: (1,2,3), (1,3,2), (2,1,3), (2,3,1), (3,1,2), (3,2,1).",
      idea: "Trong C++, ta có thể sử dụng hàm `next_permutation` trong thư viện `<algorithm>` để sinh hoán vị tiếp theo theo thứ tự từ điển một cách cực kỳ tiện lợi.",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v = {1, 2, 3};\n    \n    // Luu y: next_permutation sinh cac hoan vi lon hon hoan vi hien tai\n    // Nen ta thuong bat dau tu hoan vi nho nhat (da sap xep tang dan)\n    sort(v.begin(), v.end());\n\n    cout << \"Cac hoan vi cua {1, 2, 3}:\" << endl;\n    do {\n        for (int x : v) cout << x << \" \";\n        cout << endl;\n    } while (next_permutation(v.begin(), v.end()));\n\n    return 0;\n}",
      output: "Cac hoan vi cua {1, 2, 3}:\n1 2 3 \n1 3 2 \n2 1 3 \n2 3 1 \n3 1 2 \n3 2 1 ",
      explanation: "Hàm `next_permutation` có độ phức tạp trung bình là O(N). Để liệt kê tất cả hoán vị, tổng độ phức tạp là O(N * N!). Lưu ý quan trọng: mảng phải được sắp xếp tăng dần trước khi gọi vòng lặp `do-while` để đảm bảo không bỏ sót hoán vị nào.",
      simpleExplanation: "Giống như việc bạn đổi chỗ các chữ cái trong một từ để tạo ra các từ mới (có nghĩa hoặc không).",
      whenToUse: "Dùng khi cần duyệt qua tất cả các cách sắp xếp của một tập hợp nhỏ (thường N <= 10 hoặc 11) để tìm lời giải tối ưu.",
      commonMistakes: "1. Quên sắp xếp mảng trước khi gọi `next_permutation`.\n2. Sử dụng `next_permutation` cho mảng quá lớn (N > 12 sẽ chạy rất lâu).\n3. Không hiểu rằng `next_permutation` thay đổi trực tiếp mảng truyền vào.",
      quickTips: "Nếu bạn cần tự cài đặt mà không dùng thư viện, hãy sử dụng thuật toán quay lui (backtracking) kết hợp với mảng đánh dấu `used`.",
      steps: [
        { line: 11, explanation: "Sắp xếp mảng tăng dần để bắt đầu từ hoán vị nhỏ nhất theo thứ tự từ điển." },
        { line: 17, explanation: "Hàm next_permutation sẽ biến đổi mảng thành hoán vị tiếp theo và trả về false nếu không còn hoán vị nào lớn hơn." }
      ]
    },
    quizzes: generateQuizzes("algo_60", "Sinh hoán vị (Permutations)"),
    practices: generatePractices("algo_60", "Sinh hoán vị (Permutations)")
  },
  {
    id: "algo_61",
    title: "Bao lồi (Convex Hull)",
    category: "ALGORITHM",
    content: {
      story: "Hãy tưởng tượng một mặt phẳng có nhiều chiếc đinh đóng vào. Bạn lấy một sợi dây thun khổng lồ, căng rộng ra bao quanh tất cả các chiếc đinh rồi thả tay. Sợi dây thun sẽ co lại và ôm sát lấy các chiếc đinh ngoài cùng. Hình dạng mà sợi dây thun tạo ra chính là 'Bao lồi' của tập hợp các chiếc đinh đó!",
      concept: "Bao lồi của một tập hợp điểm là đa giác lồi nhỏ nhất chứa tất cả các điểm trong tập hợp đó. Đây là bài toán nền tảng trong hình học tính toán.",
      example: "Cho các điểm (0,0), (3,0), (3,3), (0,3), (1,1). Bao lồi là hình vuông tạo bởi 4 điểm ngoài cùng.",
      idea: "Thuật toán Monotone Chain (một biến thể của Graham Scan) hoạt động bằng cách: 1. Sắp xếp các điểm theo tọa độ x. 2. Xây dựng chuỗi trên (upper hull) và chuỗi dưới (lower hull) bằng cách duyệt qua các điểm và kiểm tra hướng rẽ (trái/phải) bằng tích chéo (cross product).",
      code: "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nstruct Point {\n    long long x, y;\n    bool operator<(const Point& p) const {\n        return x < p.x || (x == p.x && y < p.y);\n    }\n};\n\nlong long cross_product(Point a, Point b, Point c) {\n    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);\n}\n\nvector<Point> convex_hull(vector<Point>& pts) {\n    int n = pts.size(), k = 0;\n    if (n <= 2) return pts;\n    vector<Point> res(2 * n);\n    sort(pts.begin(), pts.end());\n\n    // Build lower hull\n    for (int i = 0; i < n; ++i) {\n        while (k >= 2 && cross_product(res[k - 2], res[k - 1], pts[i]) <= 0) k--;\n        res[k++] = pts[i];\n    }\n\n    // Build upper hull\n    for (int i = n - 2, t = k + 1; i >= 0; i--) {\n        while (k >= t && cross_product(res[k - 2], res[k - 1], pts[i]) <= 0) k--;\n        res[k++] = pts[i];\n    }\n\n    res.resize(k - 1);\n    return res;\n}\n\nint main() {\n    vector<Point> pts = {{0, 3}, {2, 2}, {1, 1}, {2, 1}, {3, 0}, {0, 0}, {3, 3}};\n    vector<Point> hull = convex_hull(pts);\n\n    cout << \"Cac diem thuoc bao loi:\" << endl;\n    for (auto p : hull) cout << \"(\" << p.x << \", \" << p.y << \") \";\n    cout << endl;\n    return 0;\n}",
      output: "Cac diem thuoc bao loi:\n(0, 0) (3, 0) (3, 3) (0, 3) ",
      explanation: "Độ phức tạp O(N log N) do bước sắp xếp các điểm. Bước xây dựng bao lồi chỉ tốn O(N). Hàm `cross_product` dùng để xác định hướng của 3 điểm: nếu > 0 là rẽ trái, < 0 là rẽ phải, = 0 là thẳng hàng. Thuật toán này rất ổn định và hiệu quả cho hầu hết các bài toán hình học.",
      simpleExplanation: "Giống như việc bạn tìm các 'vị trí tiền tiêu' ngoài cùng để dựng một bức tường bao quanh toàn bộ lãnh thổ của mình.",
      whenToUse: "Dùng trong đồ họa máy tính, nhận dạng mẫu, tìm khoảng cách xa nhất giữa hai điểm, hoặc các bài toán quy hoạch vùng.",
      commonMistakes: "1. Không sắp xếp các điểm trước khi xử lý.\n2. Sai sót trong công thức tích chéo (dẫn đến xác định sai hướng rẽ).\n3. Không xử lý đúng trường hợp các điểm thẳng hàng (tùy yêu cầu có lấy điểm trên cạnh hay không).",
      quickTips: "Luôn sử dụng kiểu dữ liệu `long long` cho tích chéo để tránh tràn số khi tọa độ lớn!",
      steps: [
        { line: 14, explanation: "Tích chéo giúp xác định xem điểm C nằm bên trái, bên phải hay trên đường thẳng AB." },
        { line: 26, explanation: "Xây dựng chuỗi dưới bằng cách loại bỏ các điểm tạo thành góc lõm." },
        { line: 32, explanation: "Xây dựng chuỗi trên tương tự để hoàn thiện bao lồi." }
      ]
    },
    quizzes: generateQuizzes("algo_61", "Bao lồi (Convex Hull)"),
    practices: generatePractices("algo_61", "Bao lồi (Convex Hull)")
  },
];