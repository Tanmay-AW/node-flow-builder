from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import networkx as nx
from typing import List, Optional

app = FastAPI(title="VectorShift Pipeline Builder API")

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

class PipelineNode(BaseModel):
    id: str
    type: Optional[str] = None

class PipelineEdge(BaseModel):
    source: str
    target: str
    id: Optional[str] = None

class PipelineRequest(BaseModel):
    nodes: List[PipelineNode] = Field(default_factory=list)
    edges: List[PipelineEdge] = Field(default_factory=list)

class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool

@app.get("/")
def health_check():
    return {"status": "Pipeline builder backend is running"}

@app.post("/pipelines/parse", response_model=PipelineResponse)
def analyze_pipeline(request: PipelineRequest):
    """
    Analyzes a pipeline to determine if it forms a valid DAG.
    
    Returns the count of nodes and edges, plus whether the graph
    is a directed acyclic graph (no cycles).
    """
    try:
        # Create directed graph from pipeline data
        graph = nx.DiGraph()
        
        # Add all nodes first to handle isolated nodes
        for node in request.nodes:
            graph.add_node(node.id)
        
        # Add edges - skip invalid ones rather than failing
        valid_edge_count = 0
        for edge in request.edges:
            if edge.source and edge.target:
                graph.add_edge(edge.source, edge.target)
                valid_edge_count += 1
        
        return PipelineResponse(
            num_nodes=len(request.nodes),
            num_edges=valid_edge_count,
            is_dag=nx.is_directed_acyclic_graph(graph)
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=400, 
            detail=f"Failed to analyze pipeline: {str(e)}"
        )
