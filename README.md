# makefun-nested-json-flattener

[![make.fun · u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Fastest nested JSON flattener to dotted CSV: one iterative stack pass flattens
nested plain objects with '.' keys, keeps arrays as compact JSON strings,
emits null/missing as empty, sorts columns lexicographically, preserves row
order, and RFC 4180-quotes fields containing commas, quotes, or newlines.

## Run it

```sh
node main.ts
```

Reads `/input/<id>.in`, writes `/output/<id>.out`; with no `/input` file it
reads stdin and writes stdout (public sample mode).
