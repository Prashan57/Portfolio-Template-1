#!/bin/bash

# Environment Setup Script
# This creates the necessary .env files for development

echo "🔧 Setting up environment files..."
echo ""

# Frontend .env.local
if [ ! -f "frontend/.env.local" ]; then
    echo "📝 Creating frontend/.env.local..."
    cat > frontend/.env.local << 'EOF'
# API
NEXT_PUBLIC_API_URL=http://localhost:3001

# Supabase (Placeholder - update with your actual values)
NEXT_PUBLIC_SUPABASE_URL=https://placeholder.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=placeholder-key

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=development-secret-change-in-production

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000
EOF
    echo "✅ Frontend .env.local created!"
else
    echo "⚠️  frontend/.env.local already exists, skipping..."
fi

echo ""

# Backend .env
if [ ! -f "backend/.env" ]; then
    echo "📝 Creating backend/.env..."
    cat > backend/.env << 'EOF'
# Supabase (Placeholder - update with your actual values)
SUPABASE_URL=https://placeholder.supabase.co
SUPABASE_SERVICE_ROLE_KEY=placeholder-key

# JWT
JWT_SECRET=development-secret-change-in-production

# CORS
CORS_ORIGIN=http://localhost:3000

# Server
PORT=3001
EOF
    echo "✅ Backend .env created!"
else
    echo "⚠️  backend/.env already exists, skipping..."
fi

echo ""

# Dashboard .env.local
if [ ! -f "dashboard/.env.local" ]; then
    echo "📝 Creating dashboard/.env.local..."
    cat > dashboard/.env.local << 'EOF'
# API
NEXT_PUBLIC_API_URL=http://localhost:3001

# Supabase (Placeholder - update with your actual values)
NEXT_PUBLIC_SUPABASE_URL=https://placeholder.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=placeholder-key

# NextAuth
NEXTAUTH_URL=http://localhost:3002
NEXTAUTH_SECRET=development-secret-change-in-production

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3002
EOF
    echo "✅ Dashboard .env.local created!"
else
    echo "⚠️  dashboard/.env.local already exists, skipping..."
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Environment files created!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📝 Next steps:"
echo "1. Update Supabase URLs and keys (optional for now)"
echo "2. Restart your development servers"
echo "3. The NextAuth error should be gone!"
echo ""
echo "🔒 For production, generate secure secrets with:"
echo "   openssl rand -base64 32"
echo ""
