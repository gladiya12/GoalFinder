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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      chat_messages: {
        Row: {
          created_at: string | null
          id: string
          message: string
          response: string
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          message: string
          response: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          message?: string
          response?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      colleges: {
        Row: {
          contact_email: string | null
          contact_phone: string | null
          courses_offered: string[] | null
          created_at: string | null
          district: string | null
          id: string
          latitude: number | null
          longitude: number | null
          max_fees: number | null
          min_fees: number | null
          name: string
          nirf_rank: number | null
          rating: number | null
          state: string | null
          type: string
          website: string | null
        }
        Insert: {
          contact_email?: string | null
          contact_phone?: string | null
          courses_offered?: string[] | null
          created_at?: string | null
          district?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          max_fees?: number | null
          min_fees?: number | null
          name: string
          nirf_rank?: number | null
          rating?: number | null
          state?: string | null
          type: string
          website?: string | null
        }
        Update: {
          contact_email?: string | null
          contact_phone?: string | null
          courses_offered?: string[] | null
          created_at?: string | null
          district?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          max_fees?: number | null
          min_fees?: number | null
          name?: string
          nirf_rank?: number | null
          rating?: number | null
          state?: string | null
          type?: string
          website?: string | null
        }
        Relationships: []
      }
      courses: {
        Row: {
          created_at: string | null
          description: string | null
          duration_years: number | null
          entrance_exams: string[] | null
          full_name: string
          id: string
          min_marks_required: number | null
          name: string
          related_careers: string[] | null
          stream_id: string | null
          suited_interests: string[] | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          duration_years?: number | null
          entrance_exams?: string[] | null
          full_name: string
          id: string
          min_marks_required?: number | null
          name: string
          related_careers?: string[] | null
          stream_id?: string | null
          suited_interests?: string[] | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          duration_years?: number | null
          entrance_exams?: string[] | null
          full_name?: string
          id?: string
          min_marks_required?: number | null
          name?: string
          related_careers?: string[] | null
          stream_id?: string | null
          suited_interests?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "courses_stream_id_fkey"
            columns: ["stream_id"]
            isOneToOne: false
            referencedRelation: "streams"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          board: string | null
          college_preference: string | null
          created_at: string | null
          current_class: string | null
          district: string | null
          email: string
          full_name: string | null
          id: string
          interests: string[] | null
          marks_10th: number | null
          marks_11th: number | null
          marks_12th: number | null
          max_annual_fees: number | null
          phone: string | null
          preferred_medium: string | null
          quiz_completed: boolean | null
          state: string | null
          strengths: string[] | null
          updated_at: string | null
        }
        Insert: {
          board?: string | null
          college_preference?: string | null
          created_at?: string | null
          current_class?: string | null
          district?: string | null
          email: string
          full_name?: string | null
          id: string
          interests?: string[] | null
          marks_10th?: number | null
          marks_11th?: number | null
          marks_12th?: number | null
          max_annual_fees?: number | null
          phone?: string | null
          preferred_medium?: string | null
          quiz_completed?: boolean | null
          state?: string | null
          strengths?: string[] | null
          updated_at?: string | null
        }
        Update: {
          board?: string | null
          college_preference?: string | null
          created_at?: string | null
          current_class?: string | null
          district?: string | null
          email?: string
          full_name?: string | null
          id?: string
          interests?: string[] | null
          marks_10th?: number | null
          marks_11th?: number | null
          marks_12th?: number | null
          max_annual_fees?: number | null
          phone?: string | null
          preferred_medium?: string | null
          quiz_completed?: boolean | null
          state?: string | null
          strengths?: string[] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      recommendations: {
        Row: {
          created_at: string | null
          explanation: string | null
          id: string
          recommended_id: string
          score: number | null
          type: string
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          explanation?: string | null
          id?: string
          recommended_id: string
          score?: number | null
          type: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          explanation?: string | null
          id?: string
          recommended_id?: string
          score?: number | null
          type?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recommendations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      roadmaps: {
        Row: {
          course_id: string | null
          created_at: string | null
          description: string | null
          id: string
          steps: Json
          title: string
        }
        Insert: {
          course_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          steps: Json
          title: string
        }
        Update: {
          course_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          steps?: Json
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "roadmaps_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      streams: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          min_marks_required: number | null
          name: string
          suited_interests: string[] | null
          suited_strengths: string[] | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id: string
          min_marks_required?: number | null
          name: string
          suited_interests?: string[] | null
          suited_strengths?: string[] | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          min_marks_required?: number | null
          name?: string
          suited_interests?: string[] | null
          suited_strengths?: string[] | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
