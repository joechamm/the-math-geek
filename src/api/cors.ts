import { 
  GatsbyFunctionRequest,
  GatsbyFunctionResponse, 
  GatsbyFunctionConfig,
  GatsbyFunctionBodyParserCommonMiddlewareConfig, 
  GatsbyFunctionBodyParserConfig, 
  GatsbyFunctionBodyParserUrlencodedConfig
} from "gatsby";
import Cors from "cors";

// const cors = Cors({
//   origin: "*",
//   methods: ["GET", "POST"],
// });

const cors = Cors();

export default async function corsHandler(
  req: GatsbyFunctionRequest,
  res: GatsbyFunctionResponse
) {
  // Run Cors middleware and handle errors
  await new Promise((resolve, reject) => {
    cors(req, res, result => {
      if( result instanceof Error ) {
        return reject(result);
      }

      resolve(result);
    });
  });

  res.json({ message: "Hello from the API" });
}
