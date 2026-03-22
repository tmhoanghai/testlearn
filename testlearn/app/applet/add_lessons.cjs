const fs = require('fs');

const algorithms = [
  // 20 Basic Tutorials
  { title: "Hoán đổi 2 số", category: "BASIC", desc: "Thuật toán cơ bản để hoán đổi giá trị của 2 biến." },
  { title: "Tìm Max 3 số", category: "BASIC", desc: "Tìm giá trị lớn nhất trong 3 số nguyên." },
  { title: "Tổng mảng", category: "BASIC", desc: "Tính tổng các phần tử trong mảng." },
  { title: "Đảo ngược mảng", category: "BASIC", desc: "Đảo ngược thứ tự các phần tử trong mảng." },
  { title: "Kiểm tra Palindrome", category: "BASIC", desc: "Kiểm tra xem một chuỗi có phải là chuỗi đối xứng hay không." },
  { title: "Giai thừa", category: "BASIC", desc: "Tính giai thừa của một số nguyên dương." },
  { title: "Dãy Fibonacci", category: "BASIC", desc: "Tìm số Fibonacci thứ N." },
  { title: "Kiểm tra số nguyên tố", category: "BASIC", desc: "Kiểm tra xem một số có phải là số nguyên tố hay không." },
  { title: "Ước chung lớn nhất (GCD)", category: "BASIC", desc: "Tìm ước chung lớn nhất của 2 số." },
  { title: "Bội chung nhỏ nhất (LCM)", category: "BASIC", desc: "Tìm bội chung nhỏ nhất của 2 số." },
  { title: "Tìm kiếm tuyến tính", category: "BASIC", desc: "Tìm kiếm một phần tử trong mảng bằng cách duyệt tuần tự." },
  { title: "Tìm kiếm nhị phân", category: "BASIC", desc: "Tìm kiếm một phần tử trong mảng đã sắp xếp." },
  { title: "Sắp xếp nổi bọt (Bubble Sort)", category: "BASIC", desc: "Thuật toán sắp xếp cơ bản bằng cách đổi chỗ các phần tử kề nhau." },
  { title: "Sắp xếp chọn (Selection Sort)", category: "BASIC", desc: "Thuật toán sắp xếp bằng cách chọn phần tử nhỏ nhất đưa lên đầu." },
  { title: "Sắp xếp chèn (Insertion Sort)", category: "BASIC", desc: "Thuật toán sắp xếp bằng cách chèn phần tử vào vị trí đúng." },
  { title: "Đếm số nguyên âm", category: "BASIC", desc: "Đếm số lượng nguyên âm trong một chuỗi." },
  { title: "Độ dài chuỗi", category: "BASIC", desc: "Tính độ dài của một chuỗi mà không dùng hàm có sẵn." },
  { title: "Tổng ma trận", category: "BASIC", desc: "Tính tổng 2 ma trận." },
  { title: "Ma trận chuyển vị", category: "BASIC", desc: "Tìm ma trận chuyển vị của một ma trận." },
  { title: "Thập phân sang Nhị phân", category: "BASIC", desc: "Chuyển đổi một số từ hệ thập phân sang hệ nhị phân." },
  
  // 30 Advanced Algorithms
  { title: "Merge Sort", category: "SORT", desc: "Thuật toán sắp xếp trộn với độ phức tạp O(N log N)." },
  { title: "Quick Sort", category: "SORT", desc: "Thuật toán sắp xếp nhanh dựa trên chia để trị." },
  { title: "Duyệt theo chiều sâu (DFS)", category: "GRAPH", desc: "Thuật toán duyệt đồ thị ưu tiên chiều sâu." },
  { title: "Duyệt theo chiều rộng (BFS)", category: "GRAPH", desc: "Thuật toán duyệt đồ thị ưu tiên chiều rộng." },
  { title: "Thuật toán Dijkstra", category: "GRAPH", desc: "Tìm đường đi ngắn nhất từ một đỉnh đến các đỉnh còn lại." },
  { title: "Bài toán Cái túi (Knapsack)", category: "DP", desc: "Bài toán quy hoạch động kinh điển." },
  { title: "Dãy con chung dài nhất (LCS)", category: "DP", desc: "Tìm dãy con chung dài nhất của 2 chuỗi." },
  { title: "Dãy con tăng dài nhất (LIS)", category: "DP", desc: "Tìm dãy con tăng dài nhất trong một mảng." },
  { title: "Đổi tiền (Coin Change)", category: "DP", desc: "Tìm số lượng đồng xu ít nhất để tạo ra một số tiền." },
  { title: "Hai con trỏ (Two Pointers)", category: "TECHNIQUE", desc: "Kỹ thuật sử dụng 2 con trỏ để duyệt mảng." },
  { title: "Cửa sổ trượt (Sliding Window)", category: "TECHNIQUE", desc: "Kỹ thuật tối ưu cho các bài toán mảng con liên tiếp." },
  { title: "Mảng cộng dồn (Prefix Sum)", category: "TECHNIQUE", desc: "Kỹ thuật tính tổng các phần tử trong khoảng O(1)." },
  { title: "Thuật toán Kadane", category: "DP", desc: "Tìm mảng con liên tiếp có tổng lớn nhất." },
  { title: "Sàng Eratosthenes", category: "MATH", desc: "Thuật toán tìm các số nguyên tố nhỏ hơn N hiệu quả." },
  { title: "Lũy thừa nhị phân", category: "MATH", desc: "Tính a^b % m trong thời gian O(log b)." },
  { title: "Thuật toán KMP", category: "STRING", desc: "Thuật toán tìm kiếm chuỗi con tối ưu." },
  { title: "Cấu trúc dữ liệu Trie", category: "DATA STRUCTURES", desc: "Cây tiền tố dùng để lưu trữ và tìm kiếm chuỗi." },
  { title: "Segment Tree", category: "DATA STRUCTURES", desc: "Cây phân đoạn dùng cho các truy vấn trên mảng." },
  { title: "Fenwick Tree (BIT)", category: "DATA STRUCTURES", desc: "Cây chỉ số nhị phân tối ưu cho cập nhật và truy vấn tổng." },
  { title: "Disjoint Set Union (DSU)", category: "DATA STRUCTURES", desc: "Cấu trúc dữ liệu tập hợp rời rạc." },
  { title: "Thuật toán Kruskal", category: "GRAPH", desc: "Tìm cây khung nhỏ nhất (MST) trên đồ thị." },
  { title: "Thuật toán Prim", category: "GRAPH", desc: "Tìm cây khung nhỏ nhất (MST) trên đồ thị." },
  { title: "Thuật toán Floyd-Warshall", category: "GRAPH", desc: "Tìm đường đi ngắn nhất giữa mọi cặp đỉnh." },
  { title: "Thuật toán Bellman-Ford", category: "GRAPH", desc: "Tìm đường đi ngắn nhất có thể có trọng số âm." },
  { title: "Sắp xếp Topo (Topological Sort)", category: "GRAPH", desc: "Sắp xếp các đỉnh của đồ thị có hướng không chu trình (DAG)." },
  { title: "Thuật toán Tarjan", category: "GRAPH", desc: "Tìm các thành phần liên thông mạnh trong đồ thị." },
  { title: "Quay lui (Backtracking) - N Queens", category: "ALGORITHM", desc: "Giải bài toán N quân hậu bằng quay lui." },
  { title: "Tổng tập con (Subset Sum)", category: "DP", desc: "Kiểm tra xem có tập con nào có tổng bằng S không." },
  { title: "Bao lồi (Convex Hull)", category: "GEOMETRY", desc: "Tìm bao lồi của một tập hợp các điểm." },
  { title: "Thuật toán Rabin-Karp", category: "STRING", desc: "Tìm kiếm chuỗi con sử dụng mã băm (hashing)." }
];

let content = fs.readFileSync('src/data/lessons.ts', 'utf8');

let newLessons = '';
algorithms.forEach((algo, index) => {
  const id = `algo_${index + 1}`;
  newLessons += `
  {
    id: "${id}",
    title: "${algo.title}",
    category: "${algo.category}",
    content: {
      story: "${algo.desc}",
      concept: "${algo.title}",
      example: "Ví dụ cho ${algo.title}",
      idea: "${algo.desc}",
      code: "// Code mẫu cho ${algo.title}\\n#include <iostream>\\nusing namespace std;\\nint main() { return 0; }",
      output: "Output mẫu",
      explanation: "Giải thích chi tiết về ${algo.title}.",
      whenToUse: "Khi cần giải quyết các bài toán liên quan đến ${algo.title}.",
      commonMistakes: "Các lỗi thường gặp khi cài đặt ${algo.title}.",
      quickTips: "Mẹo nhỏ để code ${algo.title} nhanh hơn."
    },
    quizzes: [],
    practices: [
      {
        id: "${id}_p1",
        title: "Thực hành: ${algo.title}",
        difficulty: "Medium",
        description: "Cài đặt thuật toán ${algo.title}.",
        template: "// Viết code của bạn ở đây\\n#include <iostream>\\nusing namespace std;\\nint main() {\\n  // TODO\\n  return 0;\\n}",
        testCases: [
          { input: "1", expectedOutput: "1" }
        ]
      }
    ]
  },`;
});

const insertIndex = content.lastIndexOf('];');
content = content.substring(0, insertIndex) + newLessons + '\n];';

fs.writeFileSync('src/data/lessons.ts', content);
console.log('Added 50 algorithms to lessons.ts');
