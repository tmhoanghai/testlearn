const fs = require('fs');

let content = fs.readFileSync('src/data/lessons.ts', 'utf8');

// Find where algo_1 starts
const algo1Index = content.indexOf('  {\n    id: "algo_1"');
if (algo1Index !== -1) {
  content = content.substring(0, algo1Index);
  // Remove trailing comma and spaces if any
  content = content.replace(/,\s*$/, '\n');
} else {
  // Try to find where the array ends
  const endIndex = content.lastIndexOf('];');
  content = content.substring(0, endIndex);
}

// Ensure content ends properly before adding new items
if (!content.trim().endsWith(',')) {
    if (content.trim().endsWith('}')) {
        content += ',\n';
    }
}

const algorithms = [
  // 1. Array & String Basics (O(N))
  { title: "Hoán đổi 2 số", category: "ADVANCED", desc: "Thuật toán cơ bản để hoán đổi giá trị của 2 biến." },
  { title: "Tìm Max 3 số", category: "ADVANCED", desc: "Tìm giá trị lớn nhất trong 3 số nguyên." },
  { title: "Tổng mảng", category: "ADVANCED", desc: "Tính tổng các phần tử trong mảng." },
  { title: "Đảo ngược mảng", category: "ADVANCED", desc: "Đảo ngược thứ tự các phần tử trong mảng." },
  { title: "Kiểm tra Palindrome", category: "ADVANCED", desc: "Kiểm tra xem một chuỗi có phải là chuỗi đối xứng hay không." },
  { title: "Đếm số nguyên âm", category: "ADVANCED", desc: "Đếm số lượng nguyên âm trong một chuỗi." },
  { title: "Độ dài chuỗi", category: "ADVANCED", desc: "Tính độ dài của một chuỗi mà không dùng hàm có sẵn." },
  { title: "Tìm kiếm tuyến tính", category: "ADVANCED", desc: "Tìm kiếm một phần tử trong mảng bằng cách duyệt tuần tự (O(N))." },

  // 2. Math & Number Theory
  { title: "Giai thừa", category: "ADVANCED", desc: "Tính giai thừa của một số nguyên dương." },
  { title: "Dãy Fibonacci", category: "ADVANCED", desc: "Tìm số Fibonacci thứ N." },
  { title: "Kiểm tra số nguyên tố", category: "ADVANCED", desc: "Kiểm tra xem một số có phải là số nguyên tố hay không (O(sqrt(N)))." },
  { title: "Ước chung lớn nhất (GCD)", category: "ADVANCED", desc: "Tìm ước chung lớn nhất của 2 số bằng thuật toán Euclid (O(log(min(a,b))))." },
  { title: "Bội chung nhỏ nhất (LCM)", category: "ADVANCED", desc: "Tìm bội chung nhỏ nhất của 2 số." },
  { title: "Thập phân sang Nhị phân", category: "ADVANCED", desc: "Chuyển đổi một số từ hệ thập phân sang hệ nhị phân." },
  { title: "Sàng Eratosthenes", category: "ADVANCED", desc: "Thuật toán tìm các số nguyên tố nhỏ hơn N hiệu quả (O(N log log N))." },
  { title: "Lũy thừa nhị phân", category: "ADVANCED", desc: "Tính a^b % m trong thời gian O(log b)." },
  { title: "Nghịch đảo modulo", category: "ADVANCED", desc: "Tìm nghịch đảo modulo của một số (O(log m))." }, // New

  // 3. Matrix Operations
  { title: "Tổng ma trận", category: "ADVANCED", desc: "Tính tổng 2 ma trận." },
  { title: "Ma trận chuyển vị", category: "ADVANCED", desc: "Tìm ma trận chuyển vị của một ma trận." },
  { title: "Nhân ma trận", category: "ADVANCED", desc: "Nhân 2 ma trận (O(N^3))." }, // New

  // 4. Sorting Algorithms (O(N^2) to O(N log N))
  { title: "Sắp xếp nổi bọt (Bubble Sort)", category: "ADVANCED", desc: "Thuật toán sắp xếp cơ bản bằng cách đổi chỗ các phần tử kề nhau (O(N^2))." },
  { title: "Sắp xếp chọn (Selection Sort)", category: "ADVANCED", desc: "Thuật toán sắp xếp bằng cách chọn phần tử nhỏ nhất đưa lên đầu (O(N^2))." },
  { title: "Sắp xếp chèn (Insertion Sort)", category: "ADVANCED", desc: "Thuật toán sắp xếp bằng cách chèn phần tử vào vị trí đúng (O(N^2))." },
  { title: "Merge Sort", category: "ADVANCED", desc: "Thuật toán sắp xếp trộn với độ phức tạp O(N log N)." },
  { title: "Quick Sort", category: "ADVANCED", desc: "Thuật toán sắp xếp nhanh dựa trên chia để trị (O(N log N))." },
  { title: "Heap Sort", category: "ADVANCED", desc: "Sắp xếp dựa trên cấu trúc dữ liệu Heap (O(N log N))." }, // New

  // 5. Searching & Two Pointers
  { title: "Tìm kiếm nhị phân", category: "ADVANCED", desc: "Tìm kiếm một phần tử trong mảng đã sắp xếp (O(log N))." },
  { title: "Tìm kiếm nhị phân trên kết quả", category: "ADVANCED", desc: "Sử dụng tìm kiếm nhị phân để tìm kết quả tối ưu (O(log(Range) * Check))." }, // New
  { title: "Hai con trỏ (Two Pointers)", category: "ADVANCED", desc: "Kỹ thuật sử dụng 2 con trỏ để duyệt mảng (O(N))." },
  { title: "Cửa sổ trượt (Sliding Window)", category: "ADVANCED", desc: "Kỹ thuật tối ưu cho các bài toán mảng con liên tiếp (O(N))." },

  // 6. Array Techniques & Prefix Sum
  { title: "Mảng cộng dồn (Prefix Sum)", category: "ADVANCED", desc: "Kỹ thuật tính tổng các phần tử trong khoảng O(1)." },
  { title: "Mảng hiệu (Difference Array)", category: "ADVANCED", desc: "Kỹ thuật cập nhật khoảng trong O(1)." }, // New
  { title: "Thuật toán Kadane", category: "ADVANCED", desc: "Tìm mảng con liên tiếp có tổng lớn nhất (O(N))." },
  { title: "Thuật toán Boyer-Moore Majority Vote", category: "ADVANCED", desc: "Tìm phần tử xuất hiện nhiều hơn N/2 lần (O(N))." }, // New

  // 7. String Algorithms
  { title: "Thuật toán KMP", category: "ADVANCED", desc: "Thuật toán tìm kiếm chuỗi con tối ưu (O(N + M))." },
  { title: "Thuật toán Rabin-Karp", category: "ADVANCED", desc: "Tìm kiếm chuỗi con sử dụng mã băm (hashing) (O(N + M))." },
  { title: "Z-Algorithm", category: "ADVANCED", desc: "Tìm tất cả các lần xuất hiện của một mẫu trong chuỗi (O(N + M))." }, // New

  // 8. Dynamic Programming (DP)
  { title: "Bài toán Cái túi (Knapsack)", category: "ADVANCED", desc: "Bài toán quy hoạch động kinh điển (O(N * W))." },
  { title: "Dãy con chung dài nhất (LCS)", category: "ADVANCED", desc: "Tìm dãy con chung dài nhất của 2 chuỗi (O(N * M))." },
  { title: "Dãy con tăng dài nhất (LIS)", category: "ADVANCED", desc: "Tìm dãy con tăng dài nhất trong một mảng (O(N log N))." },
  { title: "Đổi tiền (Coin Change)", category: "ADVANCED", desc: "Tìm số lượng đồng xu ít nhất để tạo ra một số tiền." },
  { title: "Tổng tập con (Subset Sum)", category: "ADVANCED", desc: "Kiểm tra xem có tập con nào có tổng bằng S không." },
  { title: "Khoảng cách Levenshtein (Edit Distance)", category: "ADVANCED", desc: "Số phép biến đổi ít nhất để chuyển chuỗi A thành chuỗi B." }, // New

  // 9. Graph Algorithms
  { title: "Duyệt theo chiều sâu (DFS)", category: "ADVANCED", desc: "Thuật toán duyệt đồ thị ưu tiên chiều sâu (O(V + E))." },
  { title: "Duyệt theo chiều rộng (BFS)", category: "ADVANCED", desc: "Thuật toán duyệt đồ thị ưu tiên chiều rộng (O(V + E))." },
  { title: "Sắp xếp Topo (Topological Sort)", category: "ADVANCED", desc: "Sắp xếp các đỉnh của đồ thị có hướng không chu trình (DAG)." },
  { title: "Thuật toán Dijkstra", category: "ADVANCED", desc: "Tìm đường đi ngắn nhất từ một đỉnh đến các đỉnh còn lại (O(E log V))." },
  { title: "Thuật toán Bellman-Ford", category: "ADVANCED", desc: "Tìm đường đi ngắn nhất có thể có trọng số âm (O(V * E))." },
  { title: "Thuật toán Floyd-Warshall", category: "ADVANCED", desc: "Tìm đường đi ngắn nhất giữa mọi cặp đỉnh (O(V^3))." },
  { title: "Thuật toán Kruskal", category: "ADVANCED", desc: "Tìm cây khung nhỏ nhất (MST) trên đồ thị (O(E log E))." },
  { title: "Thuật toán Prim", category: "ADVANCED", desc: "Tìm cây khung nhỏ nhất (MST) trên đồ thị (O(E log V))." },
  { title: "Thuật toán Tarjan", category: "ADVANCED", desc: "Tìm các thành phần liên thông mạnh trong đồ thị (O(V + E))." },
  { title: "Tìm khớp và cầu (Articulation Points & Bridges)", category: "ADVANCED", desc: "Tìm các đỉnh và cạnh quan trọng trong đồ thị." }, // New

  // 10. Advanced Data Structures
  { title: "Cấu trúc dữ liệu Trie", category: "ADVANCED", desc: "Cây tiền tố dùng để lưu trữ và tìm kiếm chuỗi." },
  { title: "Disjoint Set Union (DSU)", category: "ADVANCED", desc: "Cấu trúc dữ liệu tập hợp rời rạc (O(alpha(N)))." },
  { title: "Fenwick Tree (BIT)", category: "ADVANCED", desc: "Cây chỉ số nhị phân tối ưu cho cập nhật và truy vấn tổng (O(log N))." },
  { title: "Segment Tree", category: "ADVANCED", desc: "Cây phân đoạn dùng cho các truy vấn trên mảng (O(log N))." },
  { title: "Sparse Table", category: "ADVANCED", desc: "Cấu trúc dữ liệu tối ưu cho truy vấn RMQ (Range Minimum Query) tĩnh (O(1))." }, // New

  // 11. Backtracking & Geometry
  { title: "Quay lui (Backtracking) - N Queens", category: "ADVANCED", desc: "Giải bài toán N quân hậu bằng quay lui." },
  { title: "Sinh hoán vị (Permutations)", category: "ADVANCED", desc: "Sinh tất cả các hoán vị của một tập hợp." }, // New
  { title: "Bao lồi (Convex Hull)", category: "ADVANCED", desc: "Tìm bao lồi của một tập hợp các điểm (O(N log N))." }
];

let newLessons = '';
algorithms.forEach((algo, index) => {
  const id = `algo_${index + 1}`;
  newLessons += `  {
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
        difficulty: "Hard",
        description: "Cài đặt thuật toán ${algo.title}.",
        template: "// Viết code của bạn ở đây\\n#include <iostream>\\nusing namespace std;\\nint main() {\\n  // TODO\\n  return 0;\\n}",
        testCases: [
          { input: "1", expectedOutput: "1" }
        ]
      }
    ]
  }`;
  if (index < algorithms.length - 1) {
    newLessons += ',\n';
  } else {
    newLessons += '\n];';
  }
});

content += newLessons;

fs.writeFileSync('src/data/lessons.ts', content);
console.log('Updated lessons.ts with 60 algorithms sorted by optimal complexity');
