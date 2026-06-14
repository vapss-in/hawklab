import { createClient } from '@supabase/supabase-js'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Env vars are loaded via node --env-file
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase environment variables. Use --env-file flag.')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

async function createAdminUser() {
  const email = 'admin@hawklab.in'
  const password = 'Manifest@2026!!'

  console.log(`Creating/Updating admin account: ${email}...`)

  // First, check if user exists by listing users (Admin API)
  const { data: listData, error: listError } = await supabase.auth.admin.listUsers()
  
  if (listError) {
    console.error('Error listing users:', listError.message)
    return
  }

  const existingUser = listData.users.find(u => u.email === email)

  if (existingUser) {
    console.log('Account already exists. Updating password...')
    const { error: updateError } = await supabase.auth.admin.updateUserById(existingUser.id, {
      password: password,
      user_metadata: { role: 'admin' }
    })

    if (updateError) {
      console.error('Error updating account:', updateError.message)
    } else {
      console.log('Admin account updated successfully!')
    }
  } else {
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { role: 'admin' }
    })

    if (error) {
      console.error('Error creating user:', error.message)
    } else {
      console.log('Admin account created successfully!')
    }
  }
}

createAdminUser()
