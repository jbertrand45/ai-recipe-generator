export function request(ctx) {
  var ingredients = [];
  if (ctx && ctx.args && ctx.args.ingredients) {
    ingredients = ctx.args.ingredients;
  }

  var prompt =
    'Suggest a recipe idea using these ingredients:\n' +
    ingredients.join(', ') +
    '.';

  return {
    version: '2018-05-29',
    method: 'POST',
    resourcePath: '/model/anthropic.claude-3-sonnet-20240229-v1%3A0/invoke',
    params: {
      headers: {
        'content-type': 'application/json'
      },
      body: {
        anthropic_version: 'bedrock-2023-05-31',
        max_tokens: 1000,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: prompt
              }
            ]
          }
        ]
      }
    }
  };
}

export function response(ctx) {
  var body = '';
  if (ctx && ctx.result && ctx.result.body) {
    body = ctx.result.body;
  }
  return { body: body, error: '' };
}
