import json
import os
from typing import Dict, List

class PolicyLoader:
    """Load and manage policy data from policy_dataset"""
    
    def __init__(self):
        self.policies = {}
        self.policies_by_name = {}
        self._load_policies()
    
    def _load_policies(self):
        """Load policies from policy_dataset/policies.json"""
        policies_path = os.path.join(
            os.path.dirname(os.path.dirname(__file__)), 
            "data", 
            "policy_dataset", 
            "policies.json"
        )
        
        if os.path.exists(policies_path):
            with open(policies_path, 'r') as f:
                policies_list = json.load(f)
                
            for policy in policies_list:
                policy_id = policy['policy_id']
                self.policies[policy_id] = policy
                # Also index by name (lowercase for fuzzy matching)
                name_key = policy['policy_name'].lower()
                self.policies_by_name[name_key] = policy
        
        # Fallback to clauses.json if policy_dataset not found
        else:
            clauses_path = os.path.join(
                os.path.dirname(os.path.dirname(__file__)), 
                "data", 
                "clauses.json"
            )
            with open(clauses_path, 'r') as f:
                clauses = json.load(f)
                
            # Convert clauses format to policies format
            for clause_id, clause_data in clauses.items():
                self.policies[clause_id] = {
                    "policy_id": clause_id,
                    "policy_name": clause_data['title'],
                    "region": "India",
                    "year": 2025,
                    "policy_summary": clause_data['text']
                }
                self.policies_by_name[clause_data['title'].lower()] = self.policies[clause_id]
    
    def get_policy(self, policy_id: str) -> Dict:
        """Get policy by ID"""
        return self.policies.get(policy_id, {})
    
    def search_policy(self, query: str) -> Dict:
        """Search for policy by name or keywords"""
        query_lower = query.lower()
        
        # Direct ID match
        if query in self.policies:
            return self.policies[query]
        
        # Fuzzy name match
        for name_key, policy in self.policies_by_name.items():
            if query_lower in name_key:
                return policy
        
        # Keyword matching
        keywords_map = {
            'aadhaar': 'P0001',
            'gst': 'P0002',
            'tax': 'P0002',
            'rti': 'P0003',
            'information': 'P0003',
            'food': 'P0004',
            'security': 'P0004',
            'mgnrega': 'P0005',
            'employment': 'P0005',
            'rural': 'P0005',
            'juvenile': 'P0006',
            'children': 'P0006',
            'consumer': 'P0007',
            'protection': 'P0007',
            'uber': 'P0001',  # Map uber to general policy
            'ola': 'P0001',
            'swiggy': 'P0001',
            'zomato': 'P0001',
            'gig': 'P0001',
            'platform': 'P0001'
        }
        
        for keyword, policy_id in keywords_map.items():
            if keyword in query_lower:
                return self.policies.get(policy_id, {})
        
        # Default to first policy if no match -> REMOVED
        # if self.policies:
        #     return list(self.policies.values())[0]
        
        return {}
        
    def search_policies(self, query: str) -> List[Dict]:
        """Search for policies (plural) by name or keywords"""
        query_lower = query.lower()
        results = []
        
        # Keyword matching
        keywords_map = {
            'aadhaar': ['P0001'],
            'gst': ['P0002'],
            'tax': ['P0002'],
            'rti': ['P0003'],
            'information': ['P0003'],
            'food': ['P0004'],
            'security': ['P0004'],
            'mgnrega': ['P0005'],
            'employment': ['P0005'],
            'rural': ['P0005'],
            'juvenile': ['P0006'],
            'children': ['P0006'],
            'consumer': ['P0007'],
            'protection': ['P0007'],
            'gig': ['P0001', 'P0005'],
            'platform': ['P0001']
        }
        
        # 1. Check Keywords map
        for keyword, p_ids in keywords_map.items():
            if keyword in query_lower:
                for pid in p_ids:
                    if pid in self.policies:
                         results.append(self.policies[pid])

        # 2. Fuzzy name match
        for name_key, policy in self.policies_by_name.items():
            if query_lower in name_key:
                if policy not in results:
                    results.append(policy)
                    
        # 3. Direct ID match
        if query in self.policies and self.policies[query] not in results:
            results.append(self.policies[query])
            
        return results[:5] # Return top 5 matches
    
    def get_all_policies(self) -> List[Dict]:
        """Get all policies"""
        return list(self.policies.values())
    
    def get_policy_names(self) -> List[str]:
        """Get list of all policy names"""
        return [p['policy_name'] for p in self.policies.values()]

# Global instance
policy_loader = PolicyLoader()
