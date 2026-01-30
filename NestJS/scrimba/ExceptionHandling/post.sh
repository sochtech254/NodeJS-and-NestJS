#!/bin/bash
            
curl -X POST -i http://localhost:3000/profiles/ \
  -H "Content-Type:application/json" \
  -d '{
    "name": "Kai",
    "description": "This Javascript coder is a master of syntax, a weaver of the web, and a connoisseur of coffee."
}'