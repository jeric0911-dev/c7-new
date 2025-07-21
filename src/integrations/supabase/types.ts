export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instanciate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          admin_username: string
          created_at: string
          display_name: string | null
          id: string
          profile_image_url: string | null
          updated_at: string
        }
        Insert: {
          admin_username: string
          created_at?: string
          display_name?: string | null
          id?: string
          profile_image_url?: string | null
          updated_at?: string
        }
        Update: {
          admin_username?: string
          created_at?: string
          display_name?: string | null
          id?: string
          profile_image_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      blocked_users: {
        Row: {
          blocked_at: string
          blocked_by: string
          event_id: string | null
          id: string
          reason: string | null
          user_id: string
        }
        Insert: {
          blocked_at?: string
          blocked_by: string
          event_id?: string | null
          id?: string
          reason?: string | null
          user_id: string
        }
        Update: {
          blocked_at?: string
          blocked_by?: string
          event_id?: string | null
          id?: string
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      contacts: {
        Row: {
          added_at: string | null
          contact_id: string
          contact_image: string | null
          contact_mission: string | null
          contact_name: string
          contact_profession: string | null
          id: string
          user_id: string
        }
        Insert: {
          added_at?: string | null
          contact_id: string
          contact_image?: string | null
          contact_mission?: string | null
          contact_name: string
          contact_profession?: string | null
          id?: string
          user_id: string
        }
        Update: {
          added_at?: string | null
          contact_id?: string
          contact_image?: string | null
          contact_mission?: string | null
          contact_name?: string
          contact_profession?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contacts_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      direct_messages: {
        Row: {
          contact_name: string
          content: string
          created_at: string
          event_id: string | null
          id: string
          message_type: string | null
          recipient_id: string
          sender_id: string
          sender_name: string
          status: string | null
        }
        Insert: {
          contact_name: string
          content: string
          created_at?: string
          event_id?: string | null
          id?: string
          message_type?: string | null
          recipient_id: string
          sender_id: string
          sender_name: string
          status?: string | null
        }
        Update: {
          contact_name?: string
          content?: string
          created_at?: string
          event_id?: string | null
          id?: string
          message_type?: string | null
          recipient_id?: string
          sender_id?: string
          sender_name?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "direct_messages_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_participants: {
        Row: {
          event_id: string
          id: string
          joined_at: string
          status: string | null
          user_id: string
        }
        Insert: {
          event_id: string
          id?: string
          joined_at?: string
          status?: string | null
          user_id: string
        }
        Update: {
          event_id?: string
          id?: string
          joined_at?: string
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_participants_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          banner_url: string | null
          created_at: string
          created_by: string
          description: string | null
          event_date: string | null
          id: string
          location: string | null
          map_url: string | null
          qr_code_url: string | null
          status: string | null
          title: string
          updated_at: string
        }
        Insert: {
          banner_url?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          event_date?: string | null
          id?: string
          location?: string | null
          map_url?: string | null
          qr_code_url?: string | null
          status?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          banner_url?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          event_date?: string | null
          id?: string
          location?: string | null
          map_url?: string | null
          qr_code_url?: string | null
          status?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          data: Json | null
          id: string
          message: string
          read: boolean | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          data?: Json | null
          id?: string
          message: string
          read?: boolean | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: Json | null
          id?: string
          message?: string
          read?: boolean | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          amount: number
          created_at: string
          currency: string | null
          customer_email: string
          customer_first_name: string | null
          customer_last_name: string | null
          id: string
          payment_method: string | null
          status: string | null
          stripe_session_id: string | null
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          currency?: string | null
          customer_email: string
          customer_first_name?: string | null
          customer_last_name?: string | null
          id?: string
          payment_method?: string | null
          status?: string | null
          stripe_session_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string | null
          customer_email?: string
          customer_first_name?: string | null
          customer_last_name?: string | null
          id?: string
          payment_method?: string | null
          status?: string | null
          stripe_session_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      posts: {
        Row: {
          content: string | null
          created_at: string
          created_by_image: string | null
          created_by_name: string | null
          event_id: string | null
          id: string
          media: Json | null
          post_type: string
          status: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          content?: string | null
          created_at?: string
          created_by_image?: string | null
          created_by_name?: string | null
          event_id?: string | null
          id?: string
          media?: Json | null
          post_type?: string
          status?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string | null
          created_at?: string
          created_by_image?: string | null
          created_by_name?: string | null
          event_id?: string | null
          id?: string
          media?: Json | null
          post_type?: string
          status?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          allow_add_to_contacts: boolean | null
          allow_dm: boolean | null
          allow_meetup_requests: boolean | null
          created_at: string | null
          email: string | null
          id: string
          intro: string | null
          link: string | null
          mission: string | null
          name: string | null
          photo: string | null
          profession: string | null
          qr_code_url: string | null
          updated_at: string | null
          video_url: string | null
        }
        Insert: {
          allow_add_to_contacts?: boolean | null
          allow_dm?: boolean | null
          allow_meetup_requests?: boolean | null
          created_at?: string | null
          email?: string | null
          id?: string
          intro?: string | null
          link?: string | null
          mission?: string | null
          name?: string | null
          photo?: string | null
          profession?: string | null
          qr_code_url?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          allow_add_to_contacts?: boolean | null
          allow_dm?: boolean | null
          allow_meetup_requests?: boolean | null
          created_at?: string | null
          email?: string | null
          id?: string
          intro?: string | null
          link?: string | null
          mission?: string | null
          name?: string | null
          photo?: string | null
          profession?: string | null
          qr_code_url?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      shipping_addresses: {
        Row: {
          address_line_1: string
          address_line_2: string | null
          city: string
          country: string | null
          created_at: string
          first_name: string | null
          id: string
          last_name: string | null
          order_id: string
          postal_code: string
          state: string
        }
        Insert: {
          address_line_1: string
          address_line_2?: string | null
          city: string
          country?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          order_id: string
          postal_code: string
          state: string
        }
        Update: {
          address_line_1?: string
          address_line_2?: string | null
          city?: string
          country?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          order_id?: string
          postal_code?: string
          state?: string
        }
        Relationships: [
          {
            foreignKeyName: "shipping_addresses_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_responses: {
        Row: {
          id: string
          response_data: Json
          submitted_at: string
          survey_id: string
          user_id: string | null
        }
        Insert: {
          id?: string
          response_data: Json
          submitted_at?: string
          survey_id: string
          user_id?: string | null
        }
        Update: {
          id?: string
          response_data?: Json
          submitted_at?: string
          survey_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "survey_responses_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      surveys: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          expires_at: string | null
          id: string
          is_active: boolean | null
          is_public: boolean | null
          options: Json | null
          survey_type: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          options?: Json | null
          survey_type: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          options?: Json | null
          survey_type?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_contacts: {
        Row: {
          contact_id: string
          contact_link: string | null
          contact_mission: string | null
          contact_name: string
          contact_photo: string | null
          contact_profession: string | null
          created_at: string | null
          event_title: string | null
          id: string
          user_id: string
        }
        Insert: {
          contact_id: string
          contact_link?: string | null
          contact_mission?: string | null
          contact_name: string
          contact_photo?: string | null
          contact_profession?: string | null
          created_at?: string | null
          event_title?: string | null
          id?: string
          user_id: string
        }
        Update: {
          contact_id?: string
          contact_link?: string | null
          contact_mission?: string | null
          contact_name?: string
          contact_photo?: string | null
          contact_profession?: string | null
          created_at?: string | null
          event_title?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_contacts_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_favorite_contacts: {
        Row: {
          contact_id: string
          contact_name: string
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          contact_id: string
          contact_name: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          contact_id?: string
          contact_name?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      user_notes_media: {
        Row: {
          contact_id: string
          created_at: string
          id: string
          media: Json | null
          note: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          contact_id: string
          created_at?: string
          id?: string
          media?: Json | null
          note?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          id?: string
          media?: Json | null
          note?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          account_type: string | null
          created_at: string | null
          email: string | null
          id: string
          last_sign_in_at: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          account_type?: string | null
          created_at?: string | null
          email?: string | null
          id: string
          last_sign_in_at?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          account_type?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          last_sign_in_at?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_profile_media_bucket: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      create_profile_media_path: {
        Args: { user_id: string; filename: string }
        Returns: string
      }
      get_storage_buckets: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          name: string
          public: boolean
          file_size_limit: number
          allowed_mime_types: string[]
        }[]
      }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _user_id: string
          _role: Database["public"]["Enums"]["app_role"]
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "user" | "event_admin" | "master_admin"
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
    Enums: {
      app_role: ["user", "event_admin", "master_admin"],
    },
  },
} as const
