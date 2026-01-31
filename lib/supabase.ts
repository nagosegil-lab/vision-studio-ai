import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Server-side Supabase client (for API routes)
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Helper function to get user credits
export async function getUserCredits(userId: string): Promise<number> {
  if (!supabase) {
    // If Supabase is not configured, return default credits
    console.warn('Supabase not configured, using default credits');
    return 3;
  }

  try {
    const { data, error } = await supabase
      .from('users')
      .select('credits')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Error fetching user credits:', error);
      return 0;
    }

    return data?.credits || 0;
  } catch (error) {
    console.error('Error in getUserCredits:', error);
    return 0;
  }
}

// Helper function to increment user credits
export async function incrementUserCredits(userId: string, amount: number): Promise<boolean> {
  if (!supabase) {
    console.warn('Supabase not configured, skipping credit increment');
    return true;
  }

  try {
    const { data: userData } = await supabase
      .from('users')
      .select('credits')
      .eq('id', userId)
      .single();

    if (userData) {
      const { error } = await supabase
        .from('users')
        .update({ credits: userData.credits + amount })
        .eq('id', userId);

      if (error) {
        console.error('Error incrementing credits:', error);
        return false;
      }
    } else {
      // Create user if doesn't exist
      const { error } = await supabase
        .from('users')
        .insert({ id: userId, credits: amount });

      if (error) {
        console.error('Error creating user:', error);
        return false;
      }
    }

    return true;
  } catch (error) {
    console.error('Error in incrementUserCredits:', error);
    return false;
  }
}

// Helper function to set premium status
export async function setUserPremium(userId: string, premium: boolean): Promise<boolean> {
  if (!supabase) {
    console.warn('Supabase not configured, skipping premium update');
    return true;
  }

  try {
    const { error } = await supabase
      .from('users')
      .update({ isPremium: premium })
      .eq('id', userId);

    if (error) {
      console.error('Error setting premium status:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error in setUserPremium:', error);
    return false;
  }
}

// Helper function to decrement user credits
export async function decrementUserCredits(userId: string): Promise<boolean> {
  if (!supabase) {
    // If Supabase is not configured, skip credit deduction
    console.warn('Supabase not configured, skipping credit deduction');
    return true;
  }

  try {
    const { error } = await supabase.rpc('decrement_credits', {
      user_id: userId,
      amount: 1,
    });

    if (error) {
      // Fallback to direct update if RPC doesn't exist
      const { data: userData } = await supabase
        .from('users')
        .select('credits')
        .eq('id', userId)
        .single();

      if (userData && userData.credits > 0) {
        const { error: updateError } = await supabase
          .from('users')
          .update({ credits: userData.credits - 1 })
          .eq('id', userId)
          .gt('credits', 0);

        if (updateError) {
          console.error('Error decrementing credits:', updateError);
          return false;
        }
      } else {
        return false;
      }
    }

    return true;
  } catch (error) {
    console.error('Error in decrementUserCredits:', error);
    return false;
  }
}
