// Graph Implementation using Adjacency List
// Supports both directed and undirected graphs
// Methods: addEdge, removeEdge, hasEdge, printGraph, DFS, BFS

class Graph {
  constructor(directed = false) {
    this.directed = directed;
    this.adjacencyList = {};
  }

  // Add a vertex to the graph
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }

  // Add an edge between two vertices
  addEdge(u, v) {
    this.addVertex(u);
    this.addVertex(v);
    if (!this.adjacencyList[u].includes(v)) {
      this.adjacencyList[u].push(v);
    }
    if (!this.directed && !this.adjacencyList[v].includes(u)) {
      this.adjacencyList[v].push(u);
    }
  }

  // Remove an edge between two vertices
  removeEdge(u, v) {
    if (this.adjacencyList[u]) {
      this.adjacencyList[u] = this.adjacencyList[u].filter(n => n !== v);
    }
    if (!this.directed && this.adjacencyList[v]) {
      this.adjacencyList[v] = this.adjacencyList[v].filter(n => n !== u);
    }
  }

  // Check if an edge exists between two vertices
  hasEdge(u, v) {
    return !!(this.adjacencyList[u] && this.adjacencyList[u].includes(v));
  }

  // Print the graph as adjacency list
  printGraph() {
    for (let vertex in this.adjacencyList) {
      console.log(vertex + " -> " + this.adjacencyList[vertex].join(", "));
    }
  }

  // Depth-First Search (DFS) traversal
  dfs(start) {
    const visited = new Set();
    const result = [];

    const dfsHelper = (vertex) => {
      visited.add(vertex);
      result.push(vertex);
      for (let neighbor of this.adjacencyList[vertex]) {
        if (!visited.has(neighbor)) {
          dfsHelper(neighbor);
        }
      }
    };

    dfsHelper(start);
    console.log("DFS Traversal from " + start + ": " + result.join(" -> "));
    return result;
  }

  // Breadth-First Search (BFS) traversal
  bfs(start) {
    const visited = new Set();
    const queue = [start];
    const result = [];

    visited.add(start);

    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);

      for (let neighbor of this.adjacencyList[vertex]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    console.log("BFS Traversal from " + start + ": " + result.join(" -> "));
    return result;
  }
}

// ===== TESTING =====

// Test 1: Undirected graph with 5 vertices
console.log("=== Undirected Graph ===");
const undirectedGraph = new Graph(false);
undirectedGraph.addEdge("A", "B");
undirectedGraph.addEdge("A", "C");
undirectedGraph.addEdge("B", "D");
undirectedGraph.addEdge("C", "D");
undirectedGraph.addEdge("D", "E");

console.log("Graph structure:");
undirectedGraph.printGraph();

console.log("Has edge A-B: " + undirectedGraph.hasEdge("A", "B")); // true
console.log("Has edge A-D: " + undirectedGraph.hasEdge("A", "D")); // false

undirectedGraph.dfs("A");
undirectedGraph.bfs("A");

// Test 2: Directed graph with 5 vertices
console.log("\n=== Directed Graph ===");
const directedGraph = new Graph(true);
directedGraph.addEdge(1, 2);
directedGraph.addEdge(1, 3);
directedGraph.addEdge(2, 4);
directedGraph.addEdge(3, 4);
directedGraph.addEdge(4, 5);

console.log("Graph structure:");
directedGraph.printGraph();

directedGraph.dfs(1);
directedGraph.bfs(1);

// Test 3: Remove edge and verify
console.log("\n=== Edge Removal Test ===");
console.log("Before removal - Has edge A-B: " + undirectedGraph.hasEdge("A", "B")); // true
undirectedGraph.removeEdge("A", "B");
console.log("After removal - Has edge A-B: " + undirectedGraph.hasEdge("A", "B")); // false
console.log("Graph after removal:");
undirectedGraph.printGraph();
