from fastapi import FastAPI, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Dict, Any, List
from collections import defaultdict
import json


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

def is_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    # Build graph adj list
    graph = defaultdict(list)
    in_degree = defaultdict(int)
    
    # Initialize all nodes in in_degree and graph to handle isolated nodes
    for node in nodes:
        node_id = node.get("id")
        if node_id:
            in_degree[node_id] = 0
            graph[node_id] = []
            
    for edge in edges:
        source = edge.get("source")
        target = edge.get("target")
        if source and target:
            graph[source].append(target)
            in_degree[target] += 1
            
    # Kahn's algorithm
    queue = [node for node in in_degree if in_degree[node] == 0]
    visited_count = 0
    
    while queue:
        node = queue.pop(0)
        visited_count += 1
        
        for neighbor in graph[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
                
    return visited_count == len(in_degree)

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: str = Form(...)):
    try:
        pipeline_data = json.loads(pipeline)
    except json.JSONDecodeError:
        raise HTTPException(status_code=400, detail="Invalid JSON pipeline data")

    nodes = pipeline_data.get('nodes', [])
    edges = pipeline_data.get('edges', [])
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    # Check if DAG
    dag = True
    if nodes and edges:
        dag = is_dag(nodes, edges)

    # Return required format
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': dag
    }
