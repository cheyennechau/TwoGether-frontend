import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const TestSupabase = () => {
  const [pings, setPings] = useState([]);
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);

  // fetch pings on mount
  useEffect(() => {
    const fetchPings = async () => {
      const { data, error } = await supabase
        .from("pings")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) console.error(error);
      else setPings(data || []);
    };

    fetchPings();
  }, []);

  // insert new ping
  const addPing = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setSaving(true);

    // get current signed-in user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      console.error("No user signed in!");
      setSaving(false);
      return;
    }

    const { data, error } = await supabase
      .from("pings")
      .insert([{ text, owner: user.id }])
      .select()
      .single();

    if (error) {
      console.error(error);
    } else {
      setPings((prev) => [data, ...prev]); // prepend new ping
      setText(""); // clear input
    }

    setSaving(false);
  };

  return (
    <div className="max-w-md p-4 bg-white rounded shadow">
      <h2 className="text-lg font-semibold mb-3">Pings</h2>

      {/* form */}
      <form onSubmit={addPing} className="flex gap-2 mb-4">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a ping…"
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          type="submit"
          disabled={saving}
          className="border rounded px-3 py-2"
        >
          {saving ? "Adding…" : "Add"}
        </button>
      </form>

      {/* list */}
      <ul className="space-y-2">
        {pings.map((ping) => (
          <li key={ping.id} className="border rounded px-3 py-2">
            {ping.text}{" "}
            <em>({new Date(ping.created_at).toLocaleString()})</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TestSupabase;