import test from "ava";
import processAstro from "./processors/astro.js";

test("nested maps index their own arrays", async (t) => {
  const compiled = `const Astro2 = { props: {} };
const output = services.map((service) =>
  service.items.map((item) =>
    $$renderComponent($$result, "Icon", Icon, { "name": item.icon })
  )
);`;

  const run = new Function(
    "services",
    "Icon",
    "$$result",
    "$$renderComponent",
    "$$render",
    `${processAstro(compiled, "test")}\nreturn output;`
  );

  const rendered = [];
  const output = run(
    [{ items: [{ icon: "a" }, { icon: "b" }, { icon: "c" }] }],
    {},
    {},
    (_result, _name, _component, props) => rendered.push(props.name),
    (_strings, ...values) => values
  );
  await Promise.all(output.flat());

  t.deepEqual(rendered, ["a", "b", "c"]);
});
