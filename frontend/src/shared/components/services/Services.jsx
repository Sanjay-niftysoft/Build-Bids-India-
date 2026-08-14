import React, { useState } from "react";
import CategoriesPage from "../categories/CategoriesPage";

export default function Services({ onOpenModal }) {
  // Pass onOpenModal downward to the categories directory view
  return <CategoriesPage onOpenModal={onOpenModal} />;
}
