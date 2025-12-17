import { util } from "@aws-appsync/utils";

export function request(ctx) {
  var ingredients = (ctx && ctx.args && ctx.args.ingredients) || [];
  var prompt =
    "Suggest a recipe idea using these ingredients:\n" +
    ingredients.join(", ") +
    ".";

  return {
    resourcePath: "/model/anthropic.claude-3-sonnet-20240229-v1%3A0/invoke",
    method: "POST",
    params: {
      headers: {
        "Content-Type": "application/json"
      },
      body: util.toJson({
        anthropic_version: "bedrock-2023-05-31",
        max_tokens: 1000,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "\n\nHuman: " + prompt + "\n\nAssistant:"
              }
            ]
          }
        ]
      })
    }
  };
}

export function response(ctx) {
  var parsedBody = util.parseJson(ctx.result.body);
  var text = "";

  if (
    parsedBody &&
    parsedBody.content &&
    parsedBody.content.length > 0 &&
    parsedBody.content[0] &&
    typeof parsedBody.content[0].text === "string"
  ) {
    text = parsedBody.content[0].text;
  }

  return {
    body: text,
    error: ""
  };
}
