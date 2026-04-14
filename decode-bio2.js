const crypto = require('crypto');

const realBioBase64 = "eyJtYmlvIjoiMTg0MywwLDIzOCwzODI7MTg1MSwwLDI1MCwzODk7MTg1OSwwLDI3MSwzOTg7MTg2NywwLDMwMSw0MDg7MTg3NSwwLDMzNyw0MjE7MTg4MywwLDM3NSw0MzM7NjQyNDMsMCwzMjcsNDQ1OzY0MjUxLDAsMzI5LDQzOTs2NDI1OSwwLDMzMSw0MzM7NjQyNjcsMCwzMzQsNDI2OzY0Mjc2LDAsMzM2LDQxOTs2NDI4MywwLDMzOSw0MTA7NjQyOTEsMCwzNDQsNDAwOzY0Mjk5LDAsMzQ4LDM5MDs2NDMwNywwLDM1MSwzODI7NjQzMTUsMCwzNTMsMzczOzY0MzI0LDAsMzU0LDM2ODs2NDMzMSwwLDM1NCwzNjI7NjQzNDcsMCwzNTQsMzU1OzY0MzcyLDAsMzU0LDM0ODs2NDM5NSwwLDM1NCwzNDI7NjQ0MzcsMCwzNTQsMzM1OzY0NDgzLDAsMzUwLDMzMDs2NDUyMywwLDM0OSwzMjU7NjQ1NTcsMCwzNDksMzE4OzY0NTk1LDAsMzUwLDMxMzs2NDk4OCwwLDM1NSwzMTY7NjY3NjcsMSwzNTUsMzIwOzY2ODUxLDIsMzU1LDMyMDs2OTMzNiwxLDM1NSwzMjA7Njk0MjAsMiwzNTUsMzIwOzY5OTIzLDEsMzU1LDMyMDs3MDAwMywyLDM1NSwzMjA7NzA3NTUsMSwzNTUsMzIwOzcwODQzLDIsMzU1LDMyMDs3MTQ5MywxLDM1NSwzMjA7NzE1NzIsMiwzNTUsMzIwOzcxOTYzLDEsMzU1LDMyMDs3MjA0MywyLDM1NSwzMjA7NzI0ODMsMSwzNTUsMzIwOzcyNTU1LDIsMzU1LDMyMDs3MzIwMywxLDM1NSwzMjA7NzMyOTEsMiwzNTUsMzIwOzczODA3LDEsMzU1LDMyMDs3Mzg5MiwyLDM1NSwzMjA7NzQ3NjMsMCwzNDksMzIyOzc0NzczLDAsMzQ0LDMyNDs3NDc4OSwwLDMzNSwzMjc7NzQ4MDQsMCwzMjUsMzMwOzc0ODExLDAsMzE4LDMzMzs3NDgxOSwwLDMxMSwzMzU7NzQ4MjgsMCwzMDQsMzM3Ozc0ODM1LDAsMjk3LDMzOTs3NDg0MywwLDI5MiwzNDE7NzQ4NTEsMCwyODcsMzQzOzc0ODYwLDAsMjgxLDM0NTs3NDg2NywwLDI3NiwzNDc7NzQ4NzgsMCwyNzEsMzQ4Ozc0ODg1LDAsMjY1LDM1MDs3NDg5MywwLDI2MCwzNTI7NzQ5MTksMCwyNTUsMzUzOzc0OTYwLDAsMjQ5LDM1Njs3NDk5MCwwLDI0MywzNjA7NzUwNTIsMCwyMzgsMzYzOzc1MTcyLDEsMjM4LDM2Mzs3NTI1MSwyLDIzOCwzNjM7IiwidGJpbyI6IiIsImtiaW8iOiIifQ==";

try {
  const decoded = Buffer.from(realBioBase64, 'base64').toString('utf8');
  console.log("✅ FULL DECODED BIO JSON:\n");
  console.log(decoded);

  const obj = JSON.parse(decoded);

  if (obj.mouse && Array.isArray(obj.mouse)) {
    console.log(`\n✅ Total mouse events: ${obj.mouse.length}`);
    console.log(`Start time: ${obj.mouse[0][0]}`);
    console.log(`End time: ${obj.mouse[obj.mouse.length-1][0]}`);
    console.log(`Total duration: ${obj.mouse[obj.mouse.length-1][0] - obj.mouse[0][0]} ms\n`);

    console.log("FULL MOUSE EVENTS (t, x, y, type):");
    console.log("=".repeat(60));

    obj.mouse.forEach((event, index) => {
      const [t, x, y, type] = event;
      console.log(`${String(index+1).padStart(4)}:  t=${String(t).padStart(6)}   x=${String(x).padStart(4)}   y=${String(y).padStart(4)}   type=${type}`);
    });

    console.log("=".repeat(60));
    console.log("End of full mouse data");
  } else {
    console.log("❌ No 'mouse' array found in the bio");
  }

} catch (err) {
  console.error("❌ Decode failed:", err.message);
}