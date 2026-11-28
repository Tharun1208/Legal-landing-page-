"use client";

import React from "react";
import {
  IllustrationRouter,
  IllustrationRouterProps,
  Example as RouterExample,
} from "./illustration-router";

export type IllustrationAgentProps = IllustrationRouterProps;

export const IllustrationAgent: React.FC<IllustrationAgentProps> = (props) => {
  return <IllustrationRouter {...props} />;
};

export { IllustrationRouter, RouterExample as Example };
export default IllustrationAgent;
