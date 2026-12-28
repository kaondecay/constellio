export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      daily_puzzle_attempts: {
        Row: {
          completed_at: string | null
          difficulty: string
          guesses: Json
          hints_used: number
          puzzle_date: string
          puzzle_type: string
          score: number | null
          started_at: string
          status: string
          target_snapshot: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          difficulty: string
          guesses?: Json
          hints_used?: number
          puzzle_date: string
          puzzle_type: string
          score?: number | null
          started_at?: string
          status?: string
          target_snapshot?: Json | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          completed_at?: string | null
          difficulty?: string
          guesses?: Json
          hints_used?: number
          puzzle_date?: string
          puzzle_type?: string
          score?: number | null
          started_at?: string
          status?: string
          target_snapshot?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_puzzle_wins: {
        Row: {
          day: string
          game: string
          user_id: string
          won_at: string
        }
        ComputedFields: never
        Insert: {
          day?: string
          game: string
          user_id: string
          won_at?: string
        }
        Update: {
          day?: string
          game?: string
          user_id?: string
          won_at?: string
        }
        Relationships: []
      }
      problem_completions: {
        Row: {
          completed_at: string
          problem_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          problem_id: string
          user_id: string
        }
        Update: {
          completed_at?: string
          problem_id?: string
          user_id?: string
        }
        Relationships: []
      }
      problems: {
        Row: {
          answer: string | null
          contest: string
          created_at: string
          difficulty: number
          hints: string[]
          id: number
          images: string[]
          round: string | null
          solution: string | null
          source_url: string | null
          statement: string
          title: string
          topics: string[]
          year: number
        }
        ComputedFields: never
        Insert: {
          answer?: string | null
          contest: string
          created_at?: string
          difficulty?: number
          hints?: string[]
          id?: number
          images?: string[]
          round?: string | null
          solution?: string | null
          source_url?: string | null
          statement: string
          title: string
          topics?: string[]
          year: number
        }
        Update: {
          answer?: string | null
          contest?: string
          created_at?: string
          difficulty?: number
          hints?: string[]
          id?: number
          images?: string[]
          round?: string | null
          solution?: string | null
          source_url?: string | null
          statement?: string
          title?: string
          topics?: string[]
          year?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          id: string
          rating: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          rating?: number
        }
        Update: {
          created_at?: string
          id?: string
          rating?: number
        }
        Relationships: []
      }
      quiz_attempts: {
        Row: {
          category: string
          correct: boolean
          created_at: string
          id: number
          question_delta: number
          question_id: string
          round: number
          seconds: number
          user_delta: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          correct: boolean
          created_at?: string
          id?: number
          question_delta: number
          question_id: string
          round: number
          seconds: number
          user_delta: number
          user_id: string
        }
        Update: {
          category?: string
          correct?: boolean
          created_at?: string
          id?: number
          question_delta?: number
          question_id?: string
          round?: number
          seconds?: number
          user_delta?: number
          user_id?: string
        }
        Relationships: []
      }
      quiz_question_ratings: {
        Row: {
          category: string
          question_id: string
          rating: number
        }
        ComputedFields: never
        Insert: {
          category: string
          question_id: string
          rating: number
        }
        Update: {
          category?: string
          question_id?: string
          rating?: number
        }
        Relationships: []
      }
      quiz_sessions: {
        Row: {
          answer_choice: number | null
          category: string
          choice_count: number | null
          initial_rating: number | null
          mode: string
          question_id: string
          round: number
          served_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer_choice?: number | null
          category: string
          choice_count?: number | null
          initial_rating?: number | null
          mode: string
          question_id: string
          round: number
          served_at?: string
          user_id: string
        }
        Update: {
          answer_choice?: number | null
          category?: string
          choice_count?: number | null
          initial_rating?: number | null
          mode?: string
          question_id?: string
          round?: number
          served_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      daily_puzzle_record_win: {
        Args: { p_day: string; p_game: string }
        Returns: boolean
      }
      quiz_record: {
        Args: {
          p_category: string
          p_correct: boolean
          p_question: string
          p_question_delta: number
          p_round: number
          p_seconds: number
          p_user: string
          p_user_delta: number
        }
        Returns: undefined
      }
      quiz_deal_question: {
        Args: {
          p_answer: number
          p_category: string
          p_choice_count: number
          p_initial_rating: number
          p_issued_at: number
          p_mode: string
          p_question: string
          p_round: number
          p_signature: string
        }
        Returns: Json
      }
      quiz_forfeit_question: {
        Args: { p_question: string }
        Returns: Json
      }
      quiz_record_answer: {
        Args: { p_choice: number; p_question: string }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
