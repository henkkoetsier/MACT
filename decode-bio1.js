const realBioBase64 = "eyJtYmlvIjoiMTQ5MTY5LDAsMjIyLDI1ODsxNDkyMjUsMCwyMjYsMjYzOzE0OTI0OSwwLDIzMiwyNjc7MTQ5MjY1LDAsMjM4LDI2OTsxNDkyODIsMCwyNDcsMjcyOzE0OTI4OSwwLDI1NCwyNzQ7MTQ5Mjk5LDAsMjYwLDI3NjsxNDkzMDUsMCwyNjUsMjc3OzE0OTMxMywwLDI3MCwyNzg7MTQ5MzIxLDAsMjc1LDI3OTsxNDkzMzksMCwyODMsMjgwOzE0OTQ1MiwwLDI4OCwyODE7MTQ5ODI2LDAsMjkxLDI4NjsxNDk5MDUsMCwyOTAsMjkyOzE1MDAwOSwwLDI4NywyOTc7MTUwMDQ5LDAsMjgyLDMwMDsxNTAwODIsMCwyNzcsMzAxOzE1MDEwNywwLDI3MCwzMDE7MTUwMTIxLDAsMjYwLDMwMTsxNTAxMzksMCwyNTIsMzAyOzE1MDE1NCwwLDI0NSwzMDI7MTUwMTc4LDAsMjM4LDMwMjsxNTAxOTMsMCwyMzIsMzAyOzE1MDIxNywwLDIyNSwzMDI7MTUwMjQxLDAsMjE4LDMwMzsxNTAyNzQsMCwyMDgsMzA0OzE1MDI5MiwwLDIwMiwzMDU7MTUwMzI0LDAsMTk2LDMwNjs1MjU0NjYsMCwzNzcsMzEzOzUyNTU4NSwwLDM3MSwzMTM7NTI1NjM1LDAsMzYyLDMxMzs1MjU2NTgsMCwzNTYsMzEyOzUyNzc4NywxLDM1MywzMTE7NTI3ODY1LDIsMzUzLDMxMTs1MjkwODksMSwzNTMsMzExOzUyOTIwMSwyLDM1MywzMTE7NTI5OTEzLDEsMzUzLDMxMTs1MzAwMTcsMiwzNTMsMzExOzUzMDU5MywxLDM1MywzMTE7NTMwNjk3LDIsMzUzLDMxMTs1MzExNTMsMCwzNTEsMzExOzUzMTE4NSwwLDM0NiwzMTQ7NTMxMjAxLDAsMzQxLDMxNzs1MzEyMTcsMCwzMzQsMzIxOzUzMTIyNSwwLDMyOSwzMjQ7NTMxMjMzLDAsMzIzLDMyNzs1MzEyNDEsMCwzMTcsMzMwOzUzMTI0OSwwLDMxMiwzMzM7NTMxMjU3LDAsMzA3LDMzNTs1MzEyNjUsMCwzMDIsMzM3OzUzMTI4MSwwLDI5NywzNDA7NTMxMzA2LDAsMjkyLDM0MTs1MzEzMzcsMCwyODcsMzQzOzUzMTM4NSwwLDI4MiwzNDU7NTMxNDMzLDAsMjc2LDM0Nzs1MzE0NDksMCwyNzAsMzQ5OzUzMTQ2NSwwLDI2MywzNTA7NTMxNDgxLDAsMjU3LDM1Mjs1MzE1NjMsMSwyNTQsMzUzOzUzMTY0MiwyLDI1NCwzNTM7IiwidGJpbyI6IiIsImtiaW8iOiIxNTA0MjIsMCw2OzE1MDQ5MywwLDQ7MTUwNTgyLDAsMTQ7In0=";

try {
  const decoded = Buffer.from(realBioBase64, 'base64').toString('utf8');
  const obj = JSON.parse(decoded);

  if (!obj.mbio) {
    console.error("❌ No 'mbio' field found!");
    process.exit(1);
  }

  // Parse mbio string: "t,x,y,type;t,x,y,type;..."
  const rawEvents = obj.mbio.split(';').filter(Boolean);
  const events = rawEvents.map(part => {
    const [t, type, x, y] = part.split(',').map(Number);
    return { t, x, y, type };
  });

  console.log(`✅ Total events: ${events.length}`);
  console.log(`Start: t=${events[0].t}, x=${events[0].x}, y=${events[0].y}`);
  console.log(`End:   t=${events[events.length-1].t}, x=${events[events.length-1].x}, y=${events[events.length-1].y}\n`);

  // Output exactly the format you want
  const xValues = events.map(e => e.x);
  const yValues = events.map(e => e.y);

  console.log("x = [" + xValues.join(", ") + "]");
  console.log("y = [" + yValues.join(", ") + "]");

  console.log("\n✅ Done. Copy the x = [...] and y = [...] lines directly into Desmos or scatterplot.online");

} catch (err) {
  console.error("❌ Error:", err.message);
}