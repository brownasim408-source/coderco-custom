name: CoderCo Custom Action

description: Greet someone 

inputs:
  who-to-greet:
    description: who to greet
    required: true
    default: Hello

    runs:
      using: node20
      man: dist/index.js
